module.exports = [
"[project]/.next-internal/server/app/api/washes/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
"[project]/app/api/washes/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
;
;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page')) || 1;
        const limit = parseInt(searchParams.get('limit')) || 20;
        const vehicleNumber = searchParams.get('vehicleNumber');
        const vehicleId = searchParams.get('vehicleId');
        const customerId = searchParams.get('customerId');
        const washType = searchParams.get('washType');
        const status = searchParams.get('status');
        const skip = (page - 1) * limit;
        const where = {};
        if (vehicleNumber) {
            where.vehicle = {
                vehicleNumber: {
                    contains: vehicleNumber,
                    mode: 'insensitive'
                }
            };
        }
        if (vehicleId) {
            where.vehicleId = vehicleId;
        }
        if (customerId) {
            where.vehicle = {
                customerId
            };
        }
        if (washType) {
            where.washType = washType;
        }
        if (status) {
            where.status = status;
        }
        const [washes, total] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.findMany({
                where,
                include: {
                    vehicle: {
                        include: {
                            customer: {
                                select: {
                                    id: true,
                                    name: true,
                                    phoneNumber: true,
                                    email: true
                                }
                            }
                        }
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                },
                skip,
                take: limit
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.count({
                where
            })
        ]);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            washes,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching washes:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch washes'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const { vehicleId, washType, price, notes, isFreeWash = false } = await request.json();
        // Convert price to number
        const numericPrice = parseFloat(price) || 0;
        // Get vehicle details
        const vehicle = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.findUnique({
            where: {
                id: vehicleId
            },
            include: {
                customer: true
            }
        });
        if (!vehicle) {
            throw new Error('Vehicle not found');
        }
        // Get loyalty tiers to determine free wash eligibility
        const loyaltyTiers = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].loyaltyTier.findMany({
            where: {
                isActive: true
            },
            orderBy: {
                minStars: 'asc'
            }
        });
        // Count current washes for this vehicle
        const currentWashCount = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.count({
            where: {
                vehicleId,
                status: 'completed'
            }
        });
        const washNumber = currentWashCount + 1;
        // Create the wash record with a simple transaction
        const wash = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
            return await tx.wash.create({
                data: {
                    vehicleId,
                    washNumber,
                    washType,
                    price: isFreeWash ? 0 : numericPrice,
                    notes,
                    isFreeWash,
                    status: 'completed'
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.update({
            where: {
                id: vehicleId
            },
            data: {
                washCount: {
                    increment: 1
                },
                starsEarned: {
                    increment: 1
                },
                lastWashDate: new Date()
            }
        });
        // Check if customer earned a free wash based on tier benefits
        const updatedVehicle = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.findUnique({
            where: {
                id: vehicleId
            }
        });
        // Find current tier based on stars earned
        const currentTier = loyaltyTiers.sort((a, b)=>b.minStars - a.minStars).find((tier)=>updatedVehicle.starsEarned >= tier.minStars);
        if (currentTier && !isFreeWash) {
            // Check tier benefits for free wash eligibility
            const benefits = currentTier.benefits || [];
            const freeWashBenefit = benefits.find((benefit)=>benefit.toLowerCase().includes('free') && benefit.toLowerCase().includes('wash'));
            if (freeWashBenefit) {
                // Extract wash interval from benefit text
                const match = freeWashBenefit.match(/every (\d+) washes?/i);
                if (match) {
                    const washInterval = parseInt(match[1]);
                    if (updatedVehicle.washCount % washInterval === 0) {
                        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].vehicle.update({
                            where: {
                                id: vehicleId
                            },
                            data: {
                                freeWashes: {
                                    increment: 1
                                }
                            }
                        });
                    }
                }
            }
        }
        // Update analytics
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].analytics.upsert({
            where: {
                date: today
            },
            update: {
                totalWashes: {
                    increment: 1
                },
                totalRevenue: {
                    increment: isFreeWash ? 0 : numericPrice
                },
                freeWashesGiven: {
                    increment: isFreeWash ? 1 : 0
                }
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
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            wash,
            loyaltyStatus
        });
    } catch (error) {
        console.error('Error creating wash:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message || 'Failed to create wash'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__120adb4f._.js.map