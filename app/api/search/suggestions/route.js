import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { optimizeSearchTerm, isValidSearchTerm } from '@/lib/search';
import { queryCache, cacheKey } from '@/lib/cache';

// GET /api/search/suggestions - Get search suggestions
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const search = optimizeSearchTerm(searchParams.get('q') || '');
        const type = searchParams.get('type') || 'all'; // all, customers, vehicles, washes
        const limit = parseInt(searchParams.get('limit')) || 5;

        if (!search || !isValidSearchTerm(search)) {
            return NextResponse.json({ suggestions: [] });
        }

        // Check cache first
        const cacheKeyStr = `search:suggestions:${type}:${search}:${limit}`;
        const cached = queryCache.get(cacheKeyStr);
        if (cached) {
            return NextResponse.json(cached);
        }

        const suggestions = [];

        if (type === 'all' || type === 'customers') {
            // Customer suggestions - search across name, phone, and vehicle numbers
            const customerSuggestions = await prisma.customer.findMany({
                where: {
                    OR: [
                        { name: { startsWith: search, mode: 'insensitive' } },
                        { name: { contains: search, mode: 'insensitive' } },
                        { phoneNumber: { contains: search, mode: 'insensitive' } },
                        { email: { contains: search, mode: 'insensitive' } },
                        { vehicles: { some: { vehicleNumber: { contains: search, mode: 'insensitive' } } } }
                    ]
                },
                select: {
                    id: true,
                    name: true,
                    phoneNumber: true,
                    email: true,
                    vehicles: {
                        select: {
                            vehicleNumber: true,
                            vehicleType: true
                        },
                        take: 1
                    }
                },
                take: limit,
                orderBy: { name: 'asc' }
            });

            suggestions.push(...customerSuggestions.map(customer => ({
                type: 'customer',
                id: customer.id,
                text: customer.name,
                subtitle: `${customer.phoneNumber}${customer.vehicles[0] ? ` • ${customer.vehicles[0].vehicleNumber}` : ''}`,
                value: customer.name
            })));
        }

        if (type === 'all' || type === 'vehicles') {
            // Vehicle suggestions - search across vehicle number, customer name, and phone
            const vehicleSuggestions = await prisma.vehicle.findMany({
                where: {
                    OR: [
                        { vehicleNumber: { startsWith: search, mode: 'insensitive' } },
                        { vehicleNumber: { contains: search, mode: 'insensitive' } },
                        { customer: { name: { contains: search, mode: 'insensitive' } } },
                        { customer: { phoneNumber: { contains: search, mode: 'insensitive' } } }
                    ]
                },
                select: {
                    id: true,
                    vehicleNumber: true,
                    vehicleType: true,
                    customer: {
                        select: { name: true, phoneNumber: true }
                    }
                },
                take: limit,
                orderBy: { vehicleNumber: 'asc' }
            });

            suggestions.push(...vehicleSuggestions.map(vehicle => ({
                type: 'vehicle',
                id: vehicle.id,
                text: vehicle.vehicleNumber,
                subtitle: `${vehicle.customer.name} • ${vehicle.customer.phoneNumber} (${vehicle.vehicleType})`,
                value: vehicle.vehicleNumber
            })));
        }

        if (type === 'all' || type === 'washes') {
            // Wash suggestions - search across vehicle number, customer name, and phone
            const washSuggestions = await prisma.wash.findMany({
                where: {
                    OR: [
                        { vehicle: { vehicleNumber: { contains: search, mode: 'insensitive' } } },
                        { vehicle: { customer: { name: { contains: search, mode: 'insensitive' } } } },
                        { vehicle: { customer: { phoneNumber: { contains: search, mode: 'insensitive' } } } }
                    ]
                },
                select: {
                    id: true,
                    washNumber: true,
                    washType: true,
                    vehicle: {
                        select: {
                            vehicleNumber: true,
                            customer: {
                                select: { name: true, phoneNumber: true }
                            }
                        }
                    }
                },
                take: limit,
                orderBy: { createdAt: 'desc' }
            });

            suggestions.push(...washSuggestions.map(wash => ({
                type: 'wash',
                id: wash.id,
                text: `Wash #${wash.washNumber}`,
                subtitle: `${wash.vehicle.vehicleNumber} • ${wash.vehicle.customer.name} • ${wash.vehicle.customer.phoneNumber}`,
                value: wash.vehicle.vehicleNumber
            })));
        }

        // Sort suggestions by relevance (exact matches first)
        const sortedSuggestions = suggestions.sort((a, b) => {
            const aExact = a.text.toLowerCase().startsWith(search.toLowerCase());
            const bExact = b.text.toLowerCase().startsWith(search.toLowerCase());

            if (aExact && !bExact) return -1;
            if (!aExact && bExact) return 1;
            return 0;
        }).slice(0, limit);

        const result = { suggestions: sortedSuggestions };

        // Cache suggestions for 5 minutes
        queryCache.set(cacheKeyStr, result, 5 * 60 * 1000);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching search suggestions:', error);
        return NextResponse.json(
            { error: 'Failed to fetch search suggestions' },
            { status: 500 }
        );
    }
}
