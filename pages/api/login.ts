import type { NextApiRequest, NextApiResponse } from 'next'
import prisma from '../../../lib/prisma'
import bcrypt from 'bcrypt'
import { signToken } from '../../../lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { username, password } = req.body
  if (!username || !password) return res.status(400).json({ message: 'Missing' })

  const user = await prisma.ship.findUnique({ where: { username } })
  if (!user) return res.status(401).json({ message: 'Invalid' })

  const ok = await bcrypt.compare(password, user.password)
  if (!ok) return res.status(401).json({ message: 'Invalid' })

  const token = signToken({ id: user.id, ship: user.shipName })
  // set cookie
  res.setHeader('Set-Cookie', `token=${token}; HttpOnly; Path=/; Max-Age=${20*60}; SameSite=Strict`)
  return res.json({ message: 'ok' })
}
