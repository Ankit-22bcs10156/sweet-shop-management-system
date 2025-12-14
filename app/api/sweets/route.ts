import { NextRequest, NextResponse } from 'next/server'
import { withAuth, AuthenticatedRequest } from '@/lib/middleware'
import { prisma } from '@/lib/prisma'
import { createSweetSchema, searchSweetSchema } from '@/lib/validations'
import { UserRole } from '@prisma/client'

async function getSweets(req: AuthenticatedRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const name = searchParams.get('name') || undefined
    const category = searchParams.get('category') || undefined
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined

    const searchData = searchSweetSchema.parse({
      name,
      category,
      minPrice,
      maxPrice,
    })

    const where: any = {}

    if (searchData.name) {
      where.name = { contains: searchData.name, mode: 'insensitive' }
    }

    if (searchData.category) {
      where.category = { contains: searchData.category, mode: 'insensitive' }
    }

    if (searchData.minPrice !== undefined || searchData.maxPrice !== undefined) {
      where.price = {}
      if (searchData.minPrice !== undefined) {
        where.price.gte = searchData.minPrice
      }
      if (searchData.maxPrice !== undefined) {
        where.price.lte = searchData.maxPrice
      }
    }

    const sweets = await prisma.sweet.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ sweets })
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

async function createSweet(req: AuthenticatedRequest) {
  try {
    const body = await req.json()
    const validatedData = createSweetSchema.parse(body)

    const sweet = await prisma.sweet.create({
      data: validatedData,
    })

    return NextResponse.json({ sweet }, { status: 201 })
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

export const GET = withAuth(getSweets)
export const POST = withAuth(createSweet, [UserRole.ADMIN])

