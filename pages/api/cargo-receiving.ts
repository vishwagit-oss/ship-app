import type { NextApiRequest, NextApiResponse } from 'next'
import { verifyToken } from '../../../lib/auth'
import prisma from '../../../lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = req.cookies?.token
  const user = token ? verifyToken(token) : null
  if (!user) return res.status(401).json({ message: 'unauth' })

  if (req.method === 'POST') {
    const body = req.body
    // store minimal record in results table via prisma? For simplicity store in memory table using prisma Ship->ignored
    const record = await prisma.$executeRaw`INSERT INTO results (type, detail) VALUES ('Cargo', ${body.ig || body.from || 'received'})`
    return res.json({ ok: true })
  }
  return res.status(405).end()
}
