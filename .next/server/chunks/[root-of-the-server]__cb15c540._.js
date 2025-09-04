module.exports = [
"[project]/.next-internal/server/app/api/whatsapp/send-receipt/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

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
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[project]/lib/whatsapp.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// WhatsApp service for sending receipts
// Using free WhatsApp API services
__turbopack_context__.s([
    "generateReceiptHtml",
    ()=>generateReceiptHtml,
    "generateReceiptMessage",
    ()=>generateReceiptMessage,
    "sendWhatsAppMessage",
    ()=>sendWhatsAppMessage
]);
const WHATSAPP_API_URL = process.env.WHATSAPP_API_URL || 'https://api.whatsapp.com/send';
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const WHATSAPP_ACCOUNT_SID = process.env.WHATSAPP_ACCOUNT_SID;
const WHATSAPP_AUTH_TOKEN = process.env.WHATSAPP_AUTH_TOKEN;
const WHATSAPP_FROM_NUMBER = process.env.WHATSAPP_FROM_NUMBER;
// Free WhatsApp API services
const FREE_WHATSAPP_APIS = {
    // Option 1: WhatsApp Web API (Free)
    whatsappWeb: 'https://api.whatsapp.com/send',
    // Option 2: Free WhatsApp Business API (if available)
    freeBusiness: process.env.FREE_WHATSAPP_API_URL,
    // Option 3: WhatsApp Cloud API (Free tier)
    cloudAPI: process.env.WHATSAPP_CLOUD_API_URL
};
async function sendWhatsAppMessage(phoneNumber, message) {
    try {
        // Validate phone number
        if (!phoneNumber || phoneNumber.length < 10) {
            throw new Error('Invalid phone number');
        }
        // Remove any non-numeric characters from phone number
        const cleanPhone = phoneNumber.replace(/\D/g, '');
        // Add country code if not present (assuming India +91)
        const formattedPhone = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
        // Try free WhatsApp Cloud API first (if configured)
        if (FREE_WHATSAPP_APIS.cloudAPI && WHATSAPP_TOKEN) {
            try {
                const response = await fetch(`${FREE_WHATSAPP_APIS.cloudAPI}/messages`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${WHATSAPP_TOKEN}`
                    },
                    body: JSON.stringify({
                        messaging_product: 'whatsapp',
                        to: formattedPhone,
                        type: 'text',
                        text: {
                            body: message
                        }
                    })
                });
                if (response.ok) {
                    const result = await response.json();
                    return {
                        success: true,
                        message: 'WhatsApp message sent successfully!',
                        phoneNumber: formattedPhone,
                        messageId: result.messages?.[0]?.id
                    };
                }
            } catch (error) {
                console.log('Free WhatsApp Cloud API failed, trying alternative...');
            }
        }
        // Try free WhatsApp Business API (if configured)
        if (FREE_WHATSAPP_APIS.freeBusiness && WHATSAPP_TOKEN) {
            try {
                const response = await fetch(FREE_WHATSAPP_APIS.freeBusiness, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${WHATSAPP_TOKEN}`
                    },
                    body: JSON.stringify({
                        phone: formattedPhone,
                        message: message
                    })
                });
                if (response.ok) {
                    const result = await response.json();
                    return {
                        success: true,
                        message: 'WhatsApp message sent successfully!',
                        phoneNumber: formattedPhone,
                        messageId: result.id
                    };
                }
            } catch (error) {
                console.log('Free WhatsApp Business API failed, using WhatsApp Web...');
            }
        }
        // Fallback: Use WhatsApp Web API (Free)
        const whatsappUrl = `${FREE_WHATSAPP_APIS.whatsappWeb}?phone=${formattedPhone}&text=${encodeURIComponent(message)}`;
        // Try to open WhatsApp Web automatically
        try {
            // In a browser environment, this will open WhatsApp Web
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            return {
                success: true,
                message: 'WhatsApp Web opened automatically! Message ready to send.',
                phoneNumber: formattedPhone,
                url: whatsappUrl,
                autoOpened: true
            };
        } catch (error) {
            return {
                success: true,
                message: 'WhatsApp URL generated. Click to open WhatsApp and send.',
                phoneNumber: formattedPhone,
                url: whatsappUrl,
                instructions: 'Click the URL to open WhatsApp and send manually'
            };
        }
    } catch (error) {
        console.error('Error sending WhatsApp message:', error);
        return {
            success: false,
            error: error.message
        };
    }
}
function generateReceiptMessage(wash) {
    const customer = wash.vehicle.customer;
    const vehicle = wash.vehicle;
    const message = `🚗 *Moto Wash Receipt*

*Customer:* ${customer.name}
*Phone:* ${customer.phoneNumber}
*Vehicle:* ${vehicle.vehicleNumber} (${vehicle.vehicleType})
*Wash Type:* ${wash.washType}
*Price:* ₹${wash.price}
*Date:* ${new Date(wash.createdAt).toLocaleDateString('en-IN')}

${wash.isFreeWash ? '🎉 *FREE WASH* - Loyalty Reward!' : ''}

*Wash #${wash.washNumber}* for this vehicle
${wash.notes ? `*Notes:* ${wash.notes}` : ''}

Thank you for choosing Moto Wash! 🧽✨`;
    return message;
}
function generateReceiptHtml(wash, qrCodeUrl) {
    return `
    <div style="font-family: Arial, sans-serif; max-width: 400px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h1 style="color: #2563eb; margin: 0;">🚗 Moto Wash</h1>
        <p style="color: #666; margin: 5px 0;">Professional Car Wash Service</p>
      </div>
      
      <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
        <h3 style="margin: 0 0 10px 0; color: #1e40af;">Receipt Details</h3>
        <p style="margin: 5px 0;"><strong>Customer:</strong> ${wash.vehicle.customer.name}</p>
        <p style="margin: 5px 0;"><strong>Phone:</strong> ${wash.vehicle.customer.phoneNumber}</p>
        <p style="margin: 5px 0;"><strong>Vehicle:</strong> ${wash.vehicle.vehicleNumber} (${wash.vehicle.vehicleType})</p>
        <p style="margin: 5px 0;"><strong>Wash Type:</strong> ${wash.washType}</p>
        <p style="margin: 5px 0;"><strong>Price:</strong> ₹${wash.price}</p>
        <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date(wash.createdAt).toLocaleDateString('en-IN')}</p>
        ${wash.isFreeWash ? '<p style="margin: 5px 0; color: #059669; font-weight: bold;">🎉 FREE WASH - Loyalty Reward!</p>' : ''}
      </div>
      
      ${qrCodeUrl ? `
      <div style="text-align: center; margin: 20px 0;">
        <img src="${qrCodeUrl}" alt="QR Code" style="max-width: 150px; height: auto;" />
        <p style="font-size: 12px; color: #666; margin: 5px 0;">Scan for loyalty tracking</p>
      </div>
      ` : ''}
      
      <div style="text-align: center; color: #666; font-size: 14px;">
        <p>Thank you for choosing Moto Wash! 🧽✨</p>
        <p>Wash #${wash.washNumber} for this vehicle</p>
      </div>
    </div>
  `;
}
}),
"[project]/app/api/whatsapp/send-receipt/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$qrcode$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/qrcode/lib/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/whatsapp.js [app-route] (ecmascript)");
;
;
;
;
async function POST(request) {
    try {
        const { washId } = await request.json();
        // Get wash details with customer and vehicle info
        const wash = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.findUnique({
            where: {
                id: washId
            },
            include: {
                vehicle: {
                    include: {
                        customer: true
                    }
                },
                staff: true
            }
        });
        if (!wash) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Wash not found'
            }, {
                status: 404
            });
        }
        // Generate QR code for loyalty tracking
        const qrData = {
            washId: wash.id,
            vehicleNumber: wash.vehicle.vehicleNumber,
            customerPhone: wash.vehicle.customer.phoneNumber,
            washNumber: wash.washNumber
        };
        const qrCodeUrl = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$qrcode$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].toDataURL(JSON.stringify(qrData));
        // Generate receipt message
        const message = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateReceiptMessage"])(wash);
        // Send WhatsApp message
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$whatsapp$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendWhatsAppMessage"])(wash.vehicle.customer.phoneNumber, message);
        // Update wash record
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wash.update({
            where: {
                id: washId
            },
            data: {
                whatsappSent: true,
                whatsappSentAt: new Date(),
                qrCodeUrl
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: result.message,
            qrCodeUrl,
            whatsappUrl: result.url,
            instructions: result.instructions,
            phoneNumber: result.phoneNumber,
            autoOpened: result.autoOpened,
            messageId: result.messageId
        });
    } catch (error) {
        console.error('Error sending WhatsApp receipt:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to send receipt'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cb15c540._.js.map