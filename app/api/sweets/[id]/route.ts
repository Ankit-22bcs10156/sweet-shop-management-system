import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/middleware'
import { prisma } from '@/lib/prisma'
import { updateSweetSchema } from '@/lib/validations'
import { UserRole } from '@prisma/client'

async function getSweet(req: AuthenticatedRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    const sweet = await prisma.sweet.findUnique({
      where: { id },
    })

    if (!sweet) {
      return NextResponse.json(
        { error: 'Sweet not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ sweet })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function updateSweet(req: AuthenticatedRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    const body = await req.json()
    const validatedData = updateSweetSchema.parse(body)

    const sweet = await prisma.sweet.findUnique({
      where: { id },
    })

    if (!sweet) {
      return NextResponse.json(
        { error: 'Sweet not found' },
        { status: 404 }
      )
    }

    const updatedSweet = await prisma.sweet.update({
      where: { id },
      data: validatedData,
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

async function deleteSweet(req: AuthenticatedRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    const sweet = await prisma.sweet.findUnique({
      where: { id },
    })

    if (!sweet) {
      return NextResponse.json(
        { error: 'Sweet not found' },
        { status: 404 }
      )
    }

    await prisma.sweet.delete({
      where: { id },
    })

    return NextResponse.json({ message: 'Sweet deleted successfully' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export const GET = withAuth(getSweet)
export const PATCH = withAuth(updateSweet, [UserRole.ADMIN])
export const DELETE = withAuth(deleteSweet, [UserRole.ADMIN])

