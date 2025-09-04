import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/loyalty/tiers - Get all loyalty tiers
export async function GET() {
    try {
        const tiers = await prisma.loyaltyTier.findMany({
            where: { isActive: true },
            orderBy: { minStars: 'asc' }
        });

        return NextResponse.json(tiers);
    } catch (error) {
        console.error('Error fetching loyalty tiers:', error);
        return NextResponse.json(
            { error: 'Failed to fetch loyalty tiers' },
            { status: 500 }
        );
    }
}

// POST /api/loyalty/tiers - Create new loyalty tier
export async function POST(request) {
    try {
        const data = await request.json();
        console.log('Received tier data:', data); // Debug log
        const { name, minStars, description, benefits } = data;

        // Validate required fields
        if (!name || minStars === undefined) {
            return NextResponse.json(
                { error: 'Name and minStars are required' },
                { status: 400 }
            );
        }

        // Check if tier name already exists
        const existingTier = await prisma.loyaltyTier.findUnique({
            where: { name }
        });

        if (existingTier) {
            return NextResponse.json(
                { error: 'Tier name already exists' },
                { status: 400 }
            );
        }

        const tier = await prisma.loyaltyTier.create({
            data: {
                name,
                minStars: parseInt(minStars),
                maxStars: null,
                color: '#6B7280',
                bgColor: '#F3F4F6',
                description: description || '',
                benefits: benefits || []
            }
        });

        return NextResponse.json(tier);
    } catch (error) {
        console.error('Error creating loyalty tier:', error);
        return NextResponse.json(
            { error: `Failed to create loyalty tier: ${error.message}` },
            { status: 500 }
        );
    }
}
