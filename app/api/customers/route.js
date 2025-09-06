import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { buildCustomerSearchConditions, optimizeSearchTerm, isValidSearchTerm } from '@/lib/search';
import { queryCache, cacheKey } from '@/lib/cache';

// GET /api/customers - Get all customers with pagination and search
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page')) || 1;
        const limit = parseInt(searchParams.get('limit')) || 20;
        const search = optimizeSearchTerm(searchParams.get('search') || '');
        const tags = searchParams.get('tags') || '';
        const vehicleType = searchParams.get('vehicleType') || '';
        const sortBy = searchParams.get('sortBy') || 'createdAt';
        const sortOrder = searchParams.get('sortOrder') || 'desc';

        const skip = (page - 1) * limit;

        // Check cache first for search results
        const cacheKeyStr = cacheKey.customers({ page, limit, search, tags, vehicleType, sortBy, sortOrder });
        const cached = queryCache.get(cacheKeyStr);
        if (cached) {
            return NextResponse.json(cached);
        }

        // Build optimized where clause
        let whereClause = {};

        if (search && isValidSearchTerm(search)) {
            const searchConditions = buildCustomerSearchConditions(search);
            whereClause = { ...whereClause, ...searchConditions };
        }

        if (tags) {
            whereClause.tags = { hasSome: tags.split(',') };
        }

        if (vehicleType) {
            whereClause.vehicles = { some: { vehicleType } };
        }

        // Optimized query with aggregated data
        const [customers, totalCount, loyaltyTiers] = await Promise.all([
            prisma.customer.findMany({
                where: whereClause,
                include: {
                    vehicles: {
                        select: {
                            id: true,
                            vehicleNumber: true,
                            vehicleType: true,
                            washCount: true,
                            starsEarned: true,
                            lastWashDate: true,
                            freeWashes: true
                        }
                    }
                },
                orderBy: { [sortBy]: sortOrder },
                skip,
                take: limit,
            }),
            prisma.customer.count({ where: whereClause }),
            prisma.loyaltyTier.findMany({
                where: { isActive: true },
                orderBy: { minStars: 'asc' }
            })
        ]);

        // Calculate customer stats efficiently
        const customersWithStats = customers.map(customer => {
            const totalWashes = customer.vehicles.reduce((sum, vehicle) => sum + vehicle.washCount, 0);
            const totalStars = customer.vehicles.reduce((sum, vehicle) => sum + vehicle.starsEarned, 0);
            const totalVehicles = customer.vehicles.length;
            const lastWashDate = customer.vehicles
                .map(v => v.lastWashDate)
                .filter(Boolean)
                .sort((a, b) => new Date(b) - new Date(a))[0];

            // Determine customer's tier based on total stars
            let currentTier = null;
            let nextTier = null;

            for (let i = loyaltyTiers.length - 1; i >= 0; i--) {
                if (totalStars >= loyaltyTiers[i].minStars) {
                    currentTier = loyaltyTiers[i];
                    break;
                }
            }

            // Find next tier
            if (currentTier) {
                const currentIndex = loyaltyTiers.findIndex(tier => tier.id === currentTier.id);
                if (currentIndex < loyaltyTiers.length - 1) {
                    nextTier = loyaltyTiers[currentIndex + 1];
                }
            } else if (loyaltyTiers.length > 0) {
                nextTier = loyaltyTiers[0];
            }

            // Calculate stars needed for next tier
            const starsForNextTier = nextTier ? nextTier.minStars - totalStars : 0;

            return {
                ...customer,
                totalWashes,
                totalStars,
                totalVehicles,
                lastWashDate,
                currentTier,
                nextTier,
                starsForNextTier
            };
        });

        const result = {
            customers: customersWithStats,
            pagination: {
                page,
                limit,
                total: totalCount,
                totalPages: Math.ceil(totalCount / limit)
            }
        };

        // Cache search results for 1 minute
        queryCache.set(cacheKeyStr, result, 60 * 1000);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching customers:', error);
        return NextResponse.json(
            { error: 'Failed to fetch customers' },
            { status: 500 }
        );
    }
}

// POST /api/customers - Create new customer and vehicle
export async function POST(request) {
    try {
        const data = await request.json();

        // Validate required fields
        if (!data.name || !data.phoneNumber || !data.vehicleNumber || !data.vehicleType) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Check if phone number already exists
        const existingCustomer = await prisma.customer.findUnique({
            where: { phoneNumber: data.phoneNumber }
        });

        if (existingCustomer) {
            return NextResponse.json(
                { error: 'Phone number already registered' },
                { status: 400 }
            );
        }

        // Check if vehicle number already exists
        const existingVehicle = await prisma.vehicle.findUnique({
            where: { vehicleNumber: data.vehicleNumber }
        });

        if (existingVehicle) {
            return NextResponse.json(
                { error: 'Vehicle number already registered' },
                { status: 400 }
            );
        }

        // Create customer and vehicle in a transaction
        const result = await prisma.$transaction(async (tx) => {
            const customer = await tx.customer.create({
                data: {
                    name: data.name,
                    phoneNumber: data.phoneNumber,
                    email: data.email || null,
                    tags: data.tags || [],
                    notes: data.notes || null,
                }
            });

            const vehicle = await tx.vehicle.create({
                data: {
                    vehicleNumber: data.vehicleNumber,
                    vehicleType: data.vehicleType,
                    customerId: customer.id,
                }
            });

            return { customer, vehicle };
        });

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error creating customer:', error);
        return NextResponse.json(
            { error: 'Failed to create customer' },
            { status: 500 }
        );
    }
}
