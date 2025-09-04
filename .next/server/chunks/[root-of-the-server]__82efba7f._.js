module.exports = [
"[project]/.next-internal/server/app/api/dashboard/stats/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
"[project]/app/api/dashboard/stats/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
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
        const period = searchParams.get('period') || 'today'; // today, week, month, year
        const now = new Date();
        let startDate = new Date();
        // Calculate start date based on period
        switch(period){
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
        const [totalCustomers, totalVehicles, totalWashes, totalRevenue, newCustomers, newVehicles, recentWashes, topCustomers, vehicleTypeStats, washTypeStats, dailyStats] = await Promise.all([
            // Total customers
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].customer.count(),
            // Total vehicles
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.count(),
            // Total washes in period
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.count({
                where: {
                    createdAt: {
                        gte: startDate
                    },
                    status: 'completed'
                }
            }),
            // Total revenue in period
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.aggregate({
                where: {
                    createdAt: {
                        gte: startDate
                    },
                    status: 'completed',
                    isFreeWash: false
                },
                _sum: {
                    price: true
                }
            }),
            // New customers in period
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].customer.count({
                where: {
                    createdAt: {
                        gte: startDate
                    }
                }
            }),
            // New vehicles in period
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.count({
                where: {
                    createdAt: {
                        gte: startDate
                    }
                }
            }),
            // Recent washes
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.findMany({
                where: {
                    status: 'completed'
                },
                include: {
                    vehicle: {
                        include: {
                            customer: {
                                select: {
                                    name: true,
                                    phoneNumber: true
                                }
                            }
                        }
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                },
                take: 10
            }),
            // Top customers by wash count
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].customer.findMany({
                include: {
                    vehicles: {
                        select: {
                            washCount: true,
                            starsEarned: true
                        }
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
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.groupBy({
                by: [
                    'vehicleType'
                ],
                _count: {
                    vehicleType: true
                }
            }),
            // Wash type statistics
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.groupBy({
                by: [
                    'washType'
                ],
                where: {
                    createdAt: {
                        gte: startDate
                    },
                    status: 'completed'
                },
                _count: {
                    washType: true
                },
                _sum: {
                    price: true
                }
            }),
            // Daily statistics for the last 7 days
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].analytics.findMany({
                where: {
                    date: {
                        gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
                    }
                },
                orderBy: {
                    date: 'asc'
                }
            })
        ]);
        // Calculate customer statistics
        const customersWithStats = topCustomers.map((customer)=>({
                ...customer,
                totalWashes: customer.vehicles.reduce((sum, vehicle)=>sum + vehicle.washCount, 0),
                totalStars: customer.vehicles.reduce((sum, vehicle)=>sum + vehicle.starsEarned, 0),
                totalVehicles: customer.vehicles.length
            }));
        // Calculate revenue
        const revenue = totalRevenue._sum.price || 0;
        // Calculate average wash price
        const avgWashPrice = totalWashes > 0 ? revenue / totalWashes : 0;
        // Calculate loyalty statistics
        const loyaltyStats = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.aggregate({
            _sum: {
                freeWashes: true,
                starsEarned: true
            },
            _count: {
                freeWashes: true
            }
        });
        const totalFreeWashes = loyaltyStats._sum.freeWashes || 0;
        const totalStarsEarned = loyaltyStats._sum.starsEarned || 0;
        const vehiclesWithFreeWashes = loyaltyStats._count.freeWashes || 0;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
            recentWashes: recentWashes.map((wash)=>({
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
            topCustomers: customersWithStats.map((customer)=>({
                    id: customer.id,
                    name: customer.name,
                    phoneNumber: customer.phoneNumber,
                    totalWashes: customer.totalWashes,
                    totalStars: customer.totalStars,
                    totalVehicles: customer.totalVehicles,
                    tags: customer.tags
                })),
            vehicleTypeStats: vehicleTypeStats.map((stat)=>({
                    type: stat.vehicleType,
                    count: stat._count.vehicleType
                })),
            washTypeStats: washTypeStats.map((stat)=>({
                    type: stat.washType,
                    count: stat._count.washType,
                    revenue: stat._sum.price || 0
                })),
            dailyStats: dailyStats.map((stat)=>({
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
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch dashboard stats'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__82efba7f._.js.map