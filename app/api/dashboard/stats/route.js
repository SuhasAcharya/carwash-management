import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { queryCache, cacheKey } from '@/lib/cache';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const period = searchParams.get('period') || 'today'; // today, week, month, year

        // Check cache first
        const cacheKeyStr = cacheKey.dashboardStats(period);
        const cached = queryCache.get(cacheKeyStr);
        if (cached) {
            return NextResponse.json(cached);
        }

        const now = new Date();
        let startDate = new Date();

        // Calculate start date based on period
        switch (period) {
            case 'today':
                startDate.setHours(0, 0, 0, 0);
                break;
            case 'week':
                startDate.setDate(now.getDate() - 7);
                break;
            case 'month':
                startDate.setMonth(now.getMonth() - 1);
                break;
            case 'year':
                startDate.setFullYear(now.getFullYear() - 1);
                break;
            default:
                startDate.setHours(0, 0, 0, 0);
        }

        // Optimized queries - reduced from 11 to 6 parallel queries
        const [
            // Basic counts and period stats
            basicStats,
            // Recent washes with minimal data
            recentWashes,
            // Top customers with aggregated data
            topCustomers,
            // Vehicle and wash type stats
            typeStats,
            // Daily analytics
            dailyStats,
            // Loyalty stats
            loyaltyStats
        ] = await Promise.all([
            // Combined basic counts query
            prisma.$transaction([
                prisma.customer.count(),
                prisma.vehicle.count(),
                prisma.wash.count({
                    where: {
                        createdAt: { gte: startDate },
                        status: 'completed'
                    }
                }),
                prisma.wash.aggregate({
                    where: {
                        createdAt: { gte: startDate },
                        status: 'completed',
                        isFreeWash: false
                    },
                    _sum: { price: true }
                }),
                prisma.customer.count({
                    where: { createdAt: { gte: startDate } }
                }),
                prisma.vehicle.count({
                    where: { createdAt: { gte: startDate } }
                })
            ]),

            // Recent washes with minimal includes
            prisma.wash.findMany({
                where: { status: 'completed' },
                select: {
                    id: true,
                    washNumber: true,
                    washType: true,
                    price: true,
                    isFreeWash: true,
                    createdAt: true,
                    vehicle: {
                        select: {
                            vehicleNumber: true,
                            vehicleType: true,
                            customer: {
                                select: { name: true, phoneNumber: true }
                            }
                        }
                    }
                },
                orderBy: { createdAt: 'desc' },
                take: 10
            }),

            // Top customers with aggregated vehicle data
            prisma.customer.findMany({
                select: {
                    id: true,
                    name: true,
                    phoneNumber: true,
                    tags: true,
                    vehicles: {
                        select: { washCount: true, starsEarned: true }
                    }
                },
                orderBy: {
                    vehicles: {
                        _count: 'desc'
                    }
                },
                take: 5
            }),

            // Combined type statistics
            prisma.$transaction([
                prisma.vehicle.groupBy({
                    by: ['vehicleType'],
                    _count: { vehicleType: true }
                }),
                prisma.wash.groupBy({
                    by: ['washType'],
                    where: {
                        createdAt: { gte: startDate },
                        status: 'completed'
                    },
                    _count: { washType: true },
                    _sum: { price: true }
                })
            ]),

            // Daily analytics
            prisma.analytics.findMany({
                where: {
                    date: { gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) }
                },
                orderBy: { date: 'asc' }
            }),

            // Loyalty statistics
            prisma.vehicle.aggregate({
                _sum: { freeWashes: true, starsEarned: true },
                _count: { freeWashes: true }
            })
        ]);

        // Destructure basic stats
        const [totalCustomers, totalVehicles, totalWashes, totalRevenue, newCustomers, newVehicles] = basicStats;
        const [vehicleTypeStats, washTypeStats] = typeStats;

        // Calculate customer statistics
        const customersWithStats = topCustomers.map(customer => ({
            ...customer,
            totalWashes: customer.vehicles.reduce((sum, vehicle) => sum + vehicle.washCount, 0),
            totalStars: customer.vehicles.reduce((sum, vehicle) => sum + vehicle.starsEarned, 0),
            totalVehicles: customer.vehicles.length
        }));

        // Calculate revenue
        const revenue = totalRevenue._sum.price || 0;

        // Calculate average wash price
        const avgWashPrice = totalWashes > 0 ? revenue / totalWashes : 0;

        // Extract loyalty statistics
        const totalFreeWashes = loyaltyStats._sum.freeWashes || 0;
        const totalStarsEarned = loyaltyStats._sum.starsEarned || 0;
        const vehiclesWithFreeWashes = loyaltyStats._count.freeWashes || 0;

        const result = {
            overview: {
                totalCustomers,
                totalVehicles,
                totalWashes,
                totalRevenue: revenue,
                newCustomers,
                newVehicles,
                avgWashPrice: Math.round(avgWashPrice * 100) / 100,
                totalFreeWashes,
                totalStarsEarned,
                vehiclesWithFreeWashes
            },
            recentWashes: recentWashes.map(wash => ({
                id: wash.id,
                washNumber: wash.washNumber,
                washType: wash.washType,
                price: wash.price,
                isFreeWash: wash.isFreeWash,
                createdAt: wash.createdAt,
                customerName: wash.vehicle.customer.name,
                customerPhone: wash.vehicle.customer.phoneNumber,
                vehicleNumber: wash.vehicle.vehicleNumber,
                vehicleType: wash.vehicle.vehicleType
            })),
            topCustomers: customersWithStats.map(customer => ({
                id: customer.id,
                name: customer.name,
                phoneNumber: customer.phoneNumber,
                totalWashes: customer.totalWashes,
                totalStars: customer.totalStars,
                totalVehicles: customer.totalVehicles,
                tags: customer.tags
            })),
            vehicleTypeStats: vehicleTypeStats.map(stat => ({
                type: stat.vehicleType,
                count: stat._count.vehicleType
            })),
            washTypeStats: washTypeStats.map(stat => ({
                type: stat.washType,
                count: stat._count.washType,
                revenue: stat._sum.price || 0
            })),
            dailyStats: dailyStats.map(stat => ({
                date: stat.date,
                washes: stat.totalWashes,
                revenue: stat.totalRevenue,
                newCustomers: stat.newCustomers,
                newVehicles: stat.newVehicles,
                freeWashes: stat.freeWashesGiven
            }))
        };

        // Cache the result for 2 minutes
        queryCache.set(cacheKeyStr, result, 2 * 60 * 1000);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        return NextResponse.json(
            { error: 'Failed to fetch dashboard stats' },
            { status: 500 }
        );
    }
}
