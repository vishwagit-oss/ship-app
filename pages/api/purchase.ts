import type { NextApiRequest, NextApiResponse } from 'next'
import { verifyToken } from '../../../lib/auth'
import prisma from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = req.cookies?.token
  const user = token ? verifyToken(token) : null
  if (!user) return res.status(401).json({ message: 'unauth' })

  if (req.method === 'POST') {
    const { item, amount } = req.body
    // simple raw insert (ensure table exists or user can create)
    await prisma.$executeRaw`INSERT INTO results (type, detail) VALUES ('Purchase', ${item || ''})`
    return res.json({ ok: true })
  }
  return res.status(405).end()
}
