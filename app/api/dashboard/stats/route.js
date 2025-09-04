import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const period = searchParams.get('period') || 'today'; // today, week, month, year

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

        // Get basic counts
        const [
            totalCustomers,
            totalVehicles,
            totalWashes,
            totalRevenue,
            newCustomers,
            newVehicles,
            recentWashes,
            topCustomers,
            vehicleTypeStats,
            washTypeStats,
            dailyStats
        ] = await Promise.all([
            // Total customers
            prisma.customer.count(),

            // Total vehicles
            prisma.vehicle.count(),

            // Total washes in period
            prisma.wash.count({
                where: {
                    createdAt: { gte: startDate },
                    status: 'completed'
                }
            }),

            // Total revenue in period
            prisma.wash.aggregate({
                where: {
                    createdAt: { gte: startDate },
                    status: 'completed',
                    isFreeWash: false
                },
                _sum: { price: true }
            }),

            // New customers in period
            prisma.customer.count({
                where: { createdAt: { gte: startDate } }
            }),

            // New vehicles in period
            prisma.vehicle.count({
                where: { createdAt: { gte: startDate } }
            }),

            // Recent washes
            prisma.wash.findMany({
                where: { status: 'completed' },
                include: {
                    vehicle: {
                        include: {
                            customer: {
                                select: { name: true, phoneNumber: true }
                            }
                        }
                    }
                },
                orderBy: { createdAt: 'desc' },
                take: 10
            }),

            // Top customers by wash count
            prisma.customer.findMany({
                include: {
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

            // Vehicle type statistics
            prisma.vehicle.groupBy({
                by: ['vehicleType'],
                _count: { vehicleType: true }
            }),

            // Wash type statistics
            prisma.wash.groupBy({
                by: ['washType'],
                where: {
                    createdAt: { gte: startDate },
                    status: 'completed'
                },
                _count: { washType: true },
                _sum: { price: true }
            }),

            // Daily statistics for the last 7 days
            prisma.analytics.findMany({
                where: {
                    date: { gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) }
                },
                orderBy: { date: 'asc' }
            })
        ]);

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

        // Calculate loyalty statistics
        const loyaltyStats = await prisma.vehicle.aggregate({
            _sum: { freeWashes: true, starsEarned: true },
            _count: { freeWashes: true }
        });

        const totalFreeWashes = loyaltyStats._sum.freeWashes || 0;
        const totalStarsEarned = loyaltyStats._sum.starsEarned || 0;
        const vehiclesWithFreeWashes = loyaltyStats._count.freeWashes || 0;

        return NextResponse.json({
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
        });
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        return NextResponse.json(
            { error: 'Failed to fetch dashboard stats' },
            { status: 500 }
        );
    }
}
