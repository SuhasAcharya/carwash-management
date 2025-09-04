// WhatsApp service for sending receipts
// Using free WhatsApp API services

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
  cloudAPI: process.env.WHATSAPP_CLOUD_API_URL,

  // Option 4: Free WhatsApp API service
  freeAPI: 'https://api.whatsapp.com/send'
};

// Send WhatsApp message using free methods
export async function sendWhatsAppMessage(phoneNumber, message) {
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
            text: { body: message }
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

    // Try using WhatsApp Web API with automatic sending
    const whatsappUrl = `${FREE_WHATSAPP_APIS.whatsappWeb}?phone=${formattedPhone}&text=${encodeURIComponent(message)}`;
    
    // Try to open WhatsApp Web automatically
    try {
      // In a browser environment, this will open WhatsApp Web
      if (typeof window !== 'undefined') {
        window.open(whatsappUrl, '_blank');
      }
      
      return {
        success: true,
        message: 'WhatsApp Web opened! Please click "Send" to deliver the message.',
        phoneNumber: formattedPhone,
        url: whatsappUrl,
        autoOpened: true,
        requiresManualSend: true
      };
    } catch (error) {
      return {
        success: true,
        message: 'WhatsApp URL generated. Click to open WhatsApp and send.',
        phoneNumber: formattedPhone,
        url: whatsappUrl,
        instructions: 'Click the URL to open WhatsApp and send manually',
        requiresManualSend: true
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

// Generate receipt message
export function generateReceiptMessage(wash) {
  const customer = wash.vehicle.customer;
  const vehicle = wash.vehicle;

  const message = `🚗 *Moto Wash Receipt*

*Customer:* ${customer.name}
*Phone:* ${customer.phoneNumber}
*Vehicle:* ${vehicle.vehicleNumber} (${vehicle.vehicleType})

*Wash Details:*
• Type: ${wash.washType}
• Price: ₹${wash.price}
• Date: ${new Date(wash.createdAt).toLocaleDateString('en-IN')}
• Wash #: ${wash.washNumber}

*Loyalty Status:*
• Stars Earned: ${vehicle.starsEarned}/5
• Next Free Wash: ${5 - (vehicle.starsEarned % 5)} more washes

Thank you for choosing Moto Wash! 🧽✨`;

  return message;
}

// Generate receipt HTML for better formatting
export function generateReceiptHtml(wash, qrCodeUrl) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 400px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #5E43E5; margin: 0;">🚗 Moto Wash Receipt</h2>
      </div>
      
      <div style="margin-bottom: 15px;">
        <strong>Customer:</strong> ${wash.vehicle.customer.name}<br>
        <strong>Phone:</strong> ${wash.vehicle.customer.phoneNumber}<br>
        <strong>Vehicle:</strong> ${wash.vehicle.vehicleNumber} (${wash.vehicle.vehicleType})
      </div>
      
      <div style="margin-bottom: 15px;">
        <strong>Wash Details:</strong><br>
        • Type: ${wash.washType}<br>
        • Price: ₹${wash.price}<br>
        • Date: ${new Date(wash.createdAt).toLocaleDateString('en-IN')}<br>
        • Wash #: ${wash.washNumber}
      </div>
      
      <div style="margin-bottom: 15px;">
        <strong>Loyalty Status:</strong><br>
        • Stars Earned: ${wash.vehicle.starsEarned}/5<br>
        • Next Free Wash: ${5 - (wash.vehicle.starsEarned % 5)} more washes
      </div>
      
      ${qrCodeUrl ? `<div style="text-align: center; margin-top: 20px;">
        <img src="${qrCodeUrl}" alt="QR Code" style="max-width: 150px;">
        <p style="font-size: 12px; color: #666;">Scan for loyalty tracking</p>
      </div>` : ''}
      
      <div style="text-align: center; margin-top: 20px; color: #5E43E5;">
        <p>Thank you for choosing Moto Wash! 🧽✨</p>
      </div>
    </div>
  `;
}
