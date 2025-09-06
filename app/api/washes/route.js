import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { buildWashSearchConditions, optimizeSearchTerm, isValidSearchTerm } from '@/lib/search';
import { queryCache, cacheKey } from '@/lib/cache';

// GET /api/washes - Get washes with filters and pagination
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page')) || 1;
        const limit = parseInt(searchParams.get('limit')) || 20;
        const vehicleNumber = optimizeSearchTerm(searchParams.get('vehicleNumber') || '');
        const vehicleId = searchParams.get('vehicleId');
        const customerId = searchParams.get('customerId');
        const washType = searchParams.get('washType');
        const status = searchParams.get('status');
        const skip = (page - 1) * limit;

        // Check cache first for search results
        const cacheKeyStr = cacheKey.washes({ page, limit, vehicleNumber, vehicleId, customerId, washType, status });
        const cached = queryCache.get(cacheKeyStr);
        if (cached) {
            return NextResponse.json(cached);
        }

        const where = {};
        if (vehicleNumber && isValidSearchTerm(vehicleNumber)) {
            const searchConditions = buildWashSearchConditions(vehicleNumber);
            Object.assign(where, searchConditions);
        }
        if (vehicleId) {
            where.vehicleId = vehicleId;
        }
        if (customerId) {
            where.vehicle = { customerId };
        }
        if (washType) {
            where.washType = washType;
        }
        if (status) {
            where.status = status;
        }

        const [washes, total] = await Promise.all([
            prisma.wash.findMany({
                where,
                include: {
                    vehicle: {
                        include: {
                            customer: {
                                select: { id: true, name: true, phoneNumber: true, email: true }
                            }
                        }
                    }
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
            prisma.wash.count({ where })
        ]);

        const result = {
            washes,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        };

        // Cache search results for 1 minute
        queryCache.set(cacheKeyStr, result, 60 * 1000);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching washes:', error);
        return NextResponse.json(
            { error: 'Failed to fetch washes' },
            { status: 500 }
        );
    }
}

// POST /api/washes - Create new wash with loyalty tracking
export async function POST(request) {
    try {
        const { vehicleId, washType, price, notes, isFreeWash = false } = await request.json();

        // Convert price to number
        const numericPrice = parseFloat(price) || 0;

        // Get vehicle details
        const vehicle = await prisma.vehicle.findUnique({
            where: { id: vehicleId },
            include: {
                customer: true
            }
        });

        if (!vehicle) {
            throw new Error('Vehicle not found');
        }

        // Get loyalty tiers to determine free wash eligibility
        const loyaltyTiers = await prisma.loyaltyTier.findMany({
            where: { isActive: true },
            orderBy: { minStars: 'asc' }
        });

        // Count current washes for this vehicle
        const currentWashCount = await prisma.wash.count({
            where: {
                vehicleId,
                status: 'completed'
            }
        });

        const washNumber = currentWashCount + 1;

        // Create the wash record with a simple transaction
        const wash = await prisma.$transaction(async (tx) => {
            return await tx.wash.create({
                data: {
                    vehicleId,
                    washNumber,
                    washType,
                    price: isFreeWash ? 0 : numericPrice,
                    notes,
                    isFreeWash,
                    status: 'completed',

                },
                include: {
                    vehicle: {
                        include: {
                            customer: true
                        }
                    }
                }
            });
        });

        // Update vehicle wash count, stars earned, and last wash date
        await prisma.vehicle.update({
            where: { id: vehicleId },
            data: {
                washCount: { increment: 1 },
                starsEarned: { increment: 1 },
                lastWashDate: new Date()
            }
        });

        // Check if customer earned a free wash based on tier benefits
        const updatedVehicle = await prisma.vehicle.findUnique({
            where: { id: vehicleId }
        });

        // Find current tier based on stars earned
        const currentTier = loyaltyTiers
            .sort((a, b) => b.minStars - a.minStars)
            .find(tier => updatedVehicle.starsEarned >= tier.minStars);

        if (currentTier && !isFreeWash) {
            // Check tier benefits for free wash eligibility
            const benefits = currentTier.benefits || [];
            const freeWashBenefit = benefits.find(benefit =>
                benefit.toLowerCase().includes('free') &&
                benefit.toLowerCase().includes('wash')
            );

            if (freeWashBenefit) {
                // Extract wash interval from benefit text
                const match = freeWashBenefit.match(/every (\d+) washes?/i);
                if (match) {
                    const washInterval = parseInt(match[1]);
                    if (updatedVehicle.washCount % washInterval === 0) {
                        await prisma.vehicle.update({
                            where: { id: vehicleId },
                            data: {
                                freeWashes: { increment: 1 }
                            }
                        });
                    }
                }
            }
        }

        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        await prisma.analytics.upsert({
            where: { date: today },
            update: {
                totalWashes: { increment: 1 },
                totalRevenue: { increment: isFreeWash ? 0 : numericPrice },
                freeWashesGiven: { increment: isFreeWash ? 1 : 0 }
            },
            create: {
                date: today,
                totalWashes: 1,
                totalRevenue: isFreeWash ? 0 : numericPrice,
                freeWashesGiven: isFreeWash ? 1 : 0,
                newCustomers: 0,
                newVehicles: 0
            }
        });

        // Get loyalty status for response
        const loyaltyStatus = {
            currentWashes: updatedVehicle.washCount,
            starsEarned: updatedVehicle.starsEarned,
            hasEarnedFreeWash: updatedVehicle.freeWashes > 0,
            freeWashesAvailable: updatedVehicle.freeWashes
        };

        return NextResponse.json({
            wash,
            loyaltyStatus
        });
    } catch (error) {
        console.error('Error creating wash:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create wash' },
            { status: 500 }
        );
    }
}
