import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { queryCache, cacheKey } from '@/lib/cache';

// GET /api/loyalty - Get loyalty program settings and statistics
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const customerId = searchParams.get('customerId');
        const vehicleId = searchParams.get('vehicleId');

        const loyaltyTiers = await prisma.loyaltyTier.findMany({
            where: { isActive: true },
            orderBy: { minStars: 'asc' }
        });

        if (customerId) {
            const customer = await prisma.customer.findUnique({
                where: { id: customerId },
                include: {
                    vehicles: {
                        include: {
                            washes: {
                                where: { status: 'completed' },
                                orderBy: { createdAt: 'desc' }
                            }
                        }
                    }
                }
            });

            if (!customer) {
                return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
            }

            // Calculate loyalty for each vehicle
            const vehicleLoyalty = customer.vehicles.map(vehicle => {
                const totalWashes = vehicle.washCount;
                const starsEarned = vehicle.starsEarned;
                const freeWashes = vehicle.freeWashes;
                const paidWashes = totalWashes - freeWashes;

                // Calculate progress to next free wash based on tier benefits
                const currentTier = loyaltyTiers
                    .sort((a, b) => b.minStars - a.minStars)
                    .find(tier => starsEarned >= tier.minStars);

                let starsUntilFree = 0;
                let loyaltyProgress = 0;

                if (currentTier) {
                    const benefits = currentTier.benefits || [];
                    const freeWashBenefit = benefits.find(benefit =>
                        benefit.toLowerCase().includes('free') &&
                        benefit.toLowerCase().includes('wash')
                    );

                    if (freeWashBenefit) {
                        const match = freeWashBenefit.match(/every (\d+) washes?/i);
                        if (match) {
                            const washInterval = parseInt(match[1]);
                            const washesUntilFree = washInterval - (totalWashes % washInterval);
                            starsUntilFree = washesUntilFree;
                            loyaltyProgress = ((totalWashes % washInterval) / washInterval) * 100;
                        }
                    }
                }

                return {
                    id: vehicle.id,
                    vehicleNumber: vehicle.vehicleNumber,
                    vehicleType: vehicle.vehicleType,
                    totalWashes,
                    starsEarned,
                    paidWashes,
                    freeWashes,
                    starsUntilFree,
                    loyaltyProgress: Math.round(loyaltyProgress),
                    lastWashDate: vehicle.lastWashDate,
                    hasEarnedFreeWash: freeWashes > 0
                };
            });

            // Calculate customer's total stars and determine tier
            const totalStars = customer.vehicles.reduce((sum, v) => sum + v.starsEarned, 0);
            const customerTier = loyaltyTiers.find(tier =>
                totalStars >= tier.minStars
            ) || loyaltyTiers[0];

            const totalFreeWashesEarned = customer.vehicles.reduce((sum, v) => sum + v.freeWashes, 0);
            const totalFreeWashesAvailable = vehicleLoyalty.reduce((sum, v) =>
                sum + (v.hasEarnedFreeWash ? 1 : 0), 0
            );

            return NextResponse.json({
                customer: {
                    ...customer,
                    totalStars,
                    tier: customerTier
                },
                loyaltyTiers,
                vehicleLoyalty,
                totalFreeWashesEarned,
                totalFreeWashesAvailable
            });
        }

        if (vehicleId) {
            const vehicle = await prisma.vehicle.findUnique({
                where: { id: vehicleId },
                include: {
                    customer: true,
                    washes: {
                        where: { status: 'completed' },
                        orderBy: { createdAt: 'desc' }
                    }
                }
            });

            if (!vehicle) {
                return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });
            }

            const totalWashes = vehicle.washCount;
            const starsEarned = vehicle.starsEarned;
            const freeWashes = vehicle.freeWashes;
            const paidWashes = totalWashes - freeWashes;

            // Calculate progress based on tier benefits
            const currentTier = loyaltyTiers
                .sort((a, b) => b.minStars - a.minStars)
                .find(tier => starsEarned >= tier.minStars);

            let starsUntilFree = 0;
            let loyaltyProgress = 0;

            if (currentTier) {
                const benefits = currentTier.benefits || [];
                const freeWashBenefit = benefits.find(benefit =>
                    benefit.toLowerCase().includes('free') &&
                    benefit.toLowerCase().includes('wash')
                );

                if (freeWashBenefit) {
                    const match = freeWashBenefit.match(/every (\d+) washes?/i);
                    if (match) {
                        const washInterval = parseInt(match[1]);
                        const washesUntilFree = washInterval - (totalWashes % washInterval);
                        starsUntilFree = washesUntilFree;
                        loyaltyProgress = ((totalWashes % washInterval) / washInterval) * 100;
                    }
                }
            }

            return NextResponse.json({
                vehicle: {
                    ...vehicle,
                    totalWashes,
                    starsEarned,
                    paidWashes,
                    freeWashes,
                    starsUntilFree,
                    loyaltyProgress: Math.round(loyaltyProgress),
                    hasEarnedFreeWash: freeWashes > 0
                },
                loyaltyTiers
            });
        }

        // Check cache for global stats
        const cacheKeyStr = cacheKey.loyaltyStats();
        const cached = queryCache.get(cacheKeyStr);
        if (cached) {
            return NextResponse.json(cached);
        }

        // Optimized global statistics with single query
        const [globalStats, globalLoyaltyTiers] = await Promise.all([
            prisma.$transaction([
                prisma.customer.count(),
                prisma.wash.count({ where: { status: 'completed' } }),
                prisma.wash.count({ where: { isFreeWash: true, status: 'completed' } }),
                prisma.customer.count({
                    where: {
                        vehicles: {
                            some: {
                                lastWashDate: {
                                    gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
                                }
                            }
                        }
                    }
                })
            ]),
            prisma.loyaltyTier.findMany({
                where: { isActive: true },
                orderBy: { minStars: 'asc' }
            })
        ]);

        const [totalCustomers, totalWashes, totalFreeWashes, activeMembers] = globalStats;

        const result = {
            totalCustomers,
            totalWashes,
            totalFreeWashes,
            activeMembers,
            loyaltyTiers: globalLoyaltyTiers
        };

        // Cache global stats for 5 minutes
        queryCache.set(cacheKeyStr, result, 5 * 60 * 1000);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching loyalty data:', error);
        return NextResponse.json(
            { error: 'Failed to fetch loyalty data' },
            { status: 500 }
        );
    }
}


