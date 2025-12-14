import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/middleware'
import { prisma } from '@/lib/prisma'
import { purchaseSweetSchema } from '@/lib/validations'

async function handler(req: AuthenticatedRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    const body = await req.json()
    const validatedData = purchaseSweetSchema.parse(body)

    const sweet = await prisma.sweet.findUnique({
      where: { id },
    })

    if (!sweet) {
      return NextResponse.json(
        { error: 'Sweet not found' },
        { status: 404 }
      )
    }

    if (sweet.quantity < validatedData.quantity) {
      return NextResponse.json(
        { error: 'Insufficient stock' },
        { status: 400 }
      )
    }

    const updatedSweet = await prisma.sweet.update({
      where: { id },
      data: {
        quantity: sweet.quantity - validatedData.quantity,
      },
    })

    return NextResponse.json({ sweet: updatedSweet })
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export const POST = withAuth(handler)

