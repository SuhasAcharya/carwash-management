const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function seedLoyaltyTiers() {
    try {
        // Create default loyalty tiers
        const tiers = [
            {
                name: 'Bronze',
                minStars: 0,
                description: 'New customers start here',
                benefits: ['Basic wash services', 'Standard pricing']
            },
            {
                name: 'Silver',
                minStars: 10,
                description: 'Regular customers',
                benefits: ['Priority booking', '5% discount on premium washes']
            },
            {
                name: 'Gold',
                minStars: 25,
                description: 'Loyal customers',
                benefits: ['Priority booking', '10% discount on all washes', 'Free interior cleaning every 10 washes']
            },
            {
                name: 'Platinum',
                minStars: 50,
                description: 'Premium customers',
                benefits: ['VIP booking', '15% discount on all washes', 'Free premium wash every 5 washes', 'Priority customer service']
            },
            {
                name: 'Diamond',
                minStars: 100,
                description: 'Elite customers',
                benefits: ['VIP booking', '20% discount on all washes', 'Free premium wash every 3 washes', 'Dedicated customer service', 'Exclusive offers']
            }
        ];

        for (const tier of tiers) {
            await prisma.loyaltyTier.upsert({
                where: { name: tier.name },
                update: tier,
                create: tier
            });
        }



        console.log('✅ Loyalty tiers seeded successfully!');
    } catch (error) {
        console.error('❌ Error seeding loyalty tiers:', error);
    } finally {
        await prisma.$disconnect();
    }
}

seedLoyaltyTiers();
