import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, JWTPayload } from './auth'
import { UserRole } from '@prisma/client'

export interface AuthenticatedRequest extends NextRequest {
  user?: JWTPayload
}

export async function getAuthToken(req: NextRequest): Promise<string | null> {
  // Try Authorization header first
  const authHeader = req.headers.get('authorization')
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.replace('Bearer ', '')
  }

  // Try reading from request cookies first (more reliable)
  const tokenFromRequest = req.cookies.get('token')?.value
  if (tokenFromRequest) {
    return tokenFromRequest
  }

  // Fallback to cookies() if available
  try {
    const cookieStore = await cookies()
    return cookieStore.get('token')?.value || null
  } catch {
    return null
  }
}

export function withAuth(
  handler: (req: AuthenticatedRequest, context?: any) => Promise<NextResponse>,
  allowedRoles?: UserRole[]
) {
  return async (req: NextRequest, context?: any): Promise<NextResponse> => {
    const token = await getAuthToken(req)

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    if (allowedRoles && !allowedRoles.includes(payload.role)) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      )
    }

    const authenticatedReq = req as AuthenticatedRequest
    authenticatedReq.user = payload

    return handler(authenticatedReq, context)
  }
}

