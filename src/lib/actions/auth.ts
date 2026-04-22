"use server"

import { db } from '@/db'
import { users } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { sendWelcomeEmail } from '@/lib/email/welcome'

export async function ensureUserProfile(userId: string, email: string) {
  const existing = await db.query.users.findFirst({
    where: eq(users.id, userId),
  })

  if (!existing) {
    const displayName = email.split('@')[0]
    await db.insert(users).values({
      id: userId,
      email,
      displayName,
    })

    await sendWelcomeEmail(email, displayName)
  }
}