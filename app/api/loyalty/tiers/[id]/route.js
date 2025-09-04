import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/loyalty/tiers/[id] - Get specific loyalty tier
export async function GET(request, { params }) {
    try {
        const { id } = params;

        const tier = await prisma.loyaltyTier.findUnique({
            where: { id }
        });

        if (!tier) {
            return NextResponse.json(
                { error: 'Loyalty tier not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(tier);
    } catch (error) {
        console.error('Error fetching loyalty tier:', error);
        return NextResponse.json(
            { error: 'Failed to fetch loyalty tier' },
            { status: 500 }
        );
    }
}

// PUT /api/loyalty/tiers/[id] - Update loyalty tier
export async function PUT(request, { params }) {
    try {
        const { id } = params;
        const data = await request.json();
        const { name, minStars, description, benefits, isActive } = data;

        // Check if tier exists
        const existingTier = await prisma.loyaltyTier.findUnique({
            where: { id }
        });

        if (!existingTier) {
            return NextResponse.json(
                { error: 'Loyalty tier not found' },
                { status: 404 }
            );
        }

        // Check if name is being changed and if it conflicts with another tier
        if (name && name !== existingTier.name) {
            const nameConflict = await prisma.loyaltyTier.findUnique({
                where: { name }
            });

            if (nameConflict) {
                return NextResponse.json(
                    { error: 'Tier name already exists' },
                    { status: 400 }
                );
            }
        }

        const updatedTier = await prisma.loyaltyTier.update({
            where: { id },
            data: {
                name: name || existingTier.name,
                minStars: minStars !== undefined ? parseInt(minStars) : existingTier.minStars,
                maxStars: null,
                color: '#6B7280',
                bgColor: '#F3F4F6',
                description: description !== undefined ? description : existingTier.description,
                benefits: benefits || existingTier.benefits,
                isActive: isActive !== undefined ? isActive : existingTier.isActive
            }
        });

        return NextResponse.json(updatedTier);
    } catch (error) {
        console.error('Error updating loyalty tier:', error);
        return NextResponse.json(
            { error: 'Failed to update loyalty tier' },
            { status: 500 }
        );
    }
}

// DELETE /api/loyalty/tiers/[id] - Delete loyalty tier
export async function DELETE(request, { params }) {
    try {
        const { id } = params;

        // Check if tier exists
        const existingTier = await prisma.loyaltyTier.findUnique({
            where: { id }
        });

        if (!existingTier) {
            return NextResponse.json(
                { error: 'Loyalty tier not found' },
                { status: 404 }
            );
        }

        // Soft delete by setting isActive to false
        await prisma.loyaltyTier.update({
            where: { id },
            data: { isActive: false }
        });

        return NextResponse.json({ message: 'Loyalty tier deleted successfully' });
    } catch (error) {
        console.error('Error deleting loyalty tier:', error);
        return NextResponse.json(
            { error: 'Failed to delete loyalty tier' },
            { status: 500 }
        );
    }
}
