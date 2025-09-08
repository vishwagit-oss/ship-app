import type { NextApiRequest, NextApiResponse } from 'next'
import { verifyToken } from '../../../lib/auth'
import prisma from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = req.cookies?.token
  const user = token ? verifyToken(token) : null
  if (!user) return res.status(401).json({ message: 'unauth' })

  // try to read results table; if not present return dummy
  try {
    const results = await prisma.$queryRaw`SELECT id, type, detail FROM results ORDER BY id DESC LIMIT 50`
    return res.json({ results })
  } catch (e) {
    return res.json({ results: [] })
  }
}
