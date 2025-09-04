import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// PUT /api/washes/[id] - Update wash record
export async function PUT(request, { params }) {
    try {
        const { id } = params;
        const data = await request.json();

        // Validate required fields
        if (!data.washType || !data.price || !data.status) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Check if wash exists
        const existingWash = await prisma.wash.findUnique({
            where: { id },
            include: {
                vehicle: {
                    include: {
                        customer: true
                    }
                }
            }
        });

        if (!existingWash) {
            return NextResponse.json(
                { error: 'Wash record not found' },
                { status: 404 }
            );
        }

        // Update wash record
        const updatedWash = await prisma.wash.update({
            where: { id },
            data: {
                washType: data.washType,
                price: parseFloat(data.price) || 0,
                status: data.status,
                notes: data.notes || null,
                isFreeWash: data.isFreeWash || false,
            },
            include: {
                vehicle: {
                    include: {
                        customer: true
                    }
                }
            }
        });

        return NextResponse.json(updatedWash);
    } catch (error) {
        console.error('Error updating wash:', error);
        return NextResponse.json(
            { error: 'Failed to update wash' },
            { status: 500 }
        );
    }
}

// DELETE /api/washes/[id] - Delete wash record
export async function DELETE(request, { params }) {
    try {
        const { id } = params;

        // Check if wash exists
        const existingWash = await prisma.wash.findUnique({
            where: { id },
            include: {
                vehicle: {
                    include: {
                        customer: true
                    }
                }
            }
        });

        if (!existingWash) {
            return NextResponse.json(
                { error: 'Wash record not found' },
                { status: 404 }
            );
        }

        // Delete wash record
        await prisma.wash.delete({
            where: { id }
        });

        return NextResponse.json({ message: 'Wash deleted successfully' });
    } catch (error) {
        console.error('Error deleting wash:', error);
        return NextResponse.json(
            { error: 'Failed to delete wash' },
            { status: 500 }
        );
    }
}

// GET /api/washes/[id] - Get single wash record
export async function GET(request, { params }) {
    try {
        const { id } = params;

        const wash = await prisma.wash.findUnique({
            where: { id },
            include: {
                vehicle: {
                    include: {
                        customer: true
                    }
                }
            }
        });

        if (!wash) {
            return NextResponse.json(
                { error: 'Wash record not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(wash);
    } catch (error) {
        console.error('Error fetching wash:', error);
        return NextResponse.json(
            { error: 'Failed to fetch wash' },
            { status: 500 }
        );
    }
}
