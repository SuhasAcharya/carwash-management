module.exports = [
"[project]/.next-internal/server/app/api/loyalty/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/@prisma/client [external] (@prisma/client, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}),
"[project]/lib/prisma.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
let prisma;
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if (!/*TURBOPACK member replacement*/ __turbopack_context__.g.prisma) {
        /*TURBOPACK member replacement*/ __turbopack_context__.g.prisma = new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]();
    }
    prisma = /*TURBOPACK member replacement*/ __turbopack_context__.g.prisma;
}
;
}),
"[project]/app/api/loyalty/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
;
;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const customerId = searchParams.get('customerId');
        const vehicleId = searchParams.get('vehicleId');
        const loyaltyTiers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].loyaltyTier.findMany({
            where: {
                isActive: true
            },
            orderBy: {
                minStars: 'asc'
            }
        });
        if (customerId) {
            const customer = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].customer.findUnique({
                where: {
                    id: customerId
                },
                include: {
                    vehicles: {
                        include: {
                            washes: {
                                where: {
                                    status: 'completed'
                                },
                                orderBy: {
                                    createdAt: 'desc'
                                }
                            }
                        }
                    }
                }
            });
            if (!customer) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'Customer not found'
                }, {
                    status: 404
                });
            }
            // Calculate loyalty for each vehicle
            const vehicleLoyalty = customer.vehicles.map((vehicle)=>{
                const totalWashes = vehicle.washCount;
                const starsEarned = vehicle.starsEarned;
                const freeWashes = vehicle.freeWashes;
                const paidWashes = totalWashes - freeWashes;
                // Calculate progress to next free wash based on tier benefits
                const currentTier = loyaltyTiers.sort((a, b)=>b.minStars - a.minStars).find((tier)=>starsEarned >= tier.minStars);
                let starsUntilFree = 0;
                let loyaltyProgress = 0;
                if (currentTier) {
                    const benefits = currentTier.benefits || [];
                    const freeWashBenefit = benefits.find((benefit)=>benefit.toLowerCase().includes('free') && benefit.toLowerCase().includes('wash'));
                    if (freeWashBenefit) {
                        const match = freeWashBenefit.match(/every (\d+) washes?/i);
                        if (match) {
                            const washInterval = parseInt(match[1]);
                            const washesUntilFree = washInterval - totalWashes % washInterval;
                            starsUntilFree = washesUntilFree;
                            loyaltyProgress = totalWashes % washInterval / washInterval * 100;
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
            const totalStars = customer.vehicles.reduce((sum, v)=>sum + v.starsEarned, 0);
            const customerTier = loyaltyTiers.find((tier)=>totalStars >= tier.minStars) || loyaltyTiers[0];
            const totalFreeWashesEarned = customer.vehicles.reduce((sum, v)=>sum + v.freeWashes, 0);
            const totalFreeWashesAvailable = vehicleLoyalty.reduce((sum, v)=>sum + (v.hasEarnedFreeWash ? 1 : 0), 0);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
            const vehicle = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.findUnique({
                where: {
                    id: vehicleId
                },
                include: {
                    customer: true,
                    washes: {
                        where: {
                            status: 'completed'
                        },
                        orderBy: {
                            createdAt: 'desc'
                        }
                    }
                }
            });
            if (!vehicle) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'Vehicle not found'
                }, {
                    status: 404
                });
            }
            const totalWashes = vehicle.washCount;
            const starsEarned = vehicle.starsEarned;
            const freeWashes = vehicle.freeWashes;
            const paidWashes = totalWashes - freeWashes;
            // Calculate progress based on tier benefits
            const currentTier = loyaltyTiers.sort((a, b)=>b.minStars - a.minStars).find((tier)=>starsEarned >= tier.minStars);
            let starsUntilFree = 0;
            let loyaltyProgress = 0;
            if (currentTier) {
                const benefits = currentTier.benefits || [];
                const freeWashBenefit = benefits.find((benefit)=>benefit.toLowerCase().includes('free') && benefit.toLowerCase().includes('wash'));
                if (freeWashBenefit) {
                    const match = freeWashBenefit.match(/every (\d+) washes?/i);
                    if (match) {
                        const washInterval = parseInt(match[1]);
                        const washesUntilFree = washInterval - totalWashes % washInterval;
                        starsUntilFree = washesUntilFree;
                        loyaltyProgress = totalWashes % washInterval / washInterval * 100;
                    }
                }
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
        // Global statistics
        const [totalCustomers, totalWashes, totalFreeWashes, activeMembers] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].customer.count(),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.count({
                where: {
                    status: 'completed'
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.count({
                where: {
                    isFreeWash: true,
                    status: 'completed'
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].customer.count({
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
        ]);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            totalCustomers,
            totalWashes,
            totalFreeWashes,
            activeMembers,
            loyaltyTiers
        });
    } catch (error) {
        console.error('Error fetching loyalty data:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch loyalty data'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b96fe23c._.js.map