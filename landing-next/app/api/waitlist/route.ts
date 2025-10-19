import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { tooMany } from '@/lib/ratelimit'

// Lazy import Prisma only when needed to avoid issues in environments without setup
async function getPrisma() {
  try {
    const { PrismaClient } = await import('@prisma/client')
    const prisma = new PrismaClient()
    return prisma
  } catch (e) {
    return null
  }
}

const schema = z.object({
  email: z.string().email(),
  name: z.string().trim().min(1).optional().or(z.literal('')),
  business_name: z.string().trim().optional().or(z.literal('')),
  category: z.enum(['fashion', 'skincare', 'fnb', 'other']).optional().or(z.literal('')),
  chats_per_day: z.coerce.number().int().min(0).max(100000).optional(),
  whatsapp: z.string().trim().optional().or(z.literal('')),
  notes: z.string().trim().optional().or(z.literal('')),
  consent: z.coerce.boolean(),
  website: z.string().optional().or(z.literal('')),
  utm_source: z.string().optional().or(z.literal('')),
  utm_medium: z.string().optional().or(z.literal('')),
  utm_campaign: z.string().optional().or(z.literal('')),
  referrer: z.string().optional().or(z.literal('')),
})

function getClientIp(req: NextRequest): string | undefined {
  const xf = req.headers.get('x-forwarded-for')
  if (xf) return xf.split(',')[0].trim()
  const realIp = req.headers.get('x-real-ip')
  if (realIp) return realIp
  return undefined
}

async function saveToFile(data: any) {
  try {
    const fs = await import('fs/promises')
    const path = await import('path')
    const dir = path.join(process.cwd(), '.data')
    await fs.mkdir(dir, { recursive: true })
    const file = path.join(dir, 'waitlist.json')
    let arr: any[] = []
    try {
      const raw = await fs.readFile(file, 'utf8')
      arr = JSON.parse(raw)
    } catch {}
    const idx = arr.findIndex((x) => x.email?.toLowerCase() === data.email.toLowerCase())
    if (idx >= 0) {
      arr[idx] = { ...arr[idx], ...data, updatedAt: new Date().toISOString() }
    } else {
      arr.push({ ...data, id: data.id || Date.now().toString(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
    }
    await fs.writeFile(file, JSON.stringify(arr, null, 2))
  } catch (e) {
    // ignore file errors in serverless
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  if (tooMany(ip)) {
    return NextResponse.json({ success: false, message: 'Terlalu cepat. Coba lagi beberapa detik ya.' }, { status: 429 })
  }

  const json = await req.json().catch(() => null)
  const parsed = schema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: 'Data tidak valid. Mohon cek kembali.' }, { status: 400 })
  }

  const data = parsed.data

  if (!data.consent) {
    return NextResponse.json({ success: false, message: 'Mohon setujui persetujuan terlebih dahulu.' }, { status: 400 })
  }

  // Honeypot
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ success: true, message: 'Terima kasih!' })
  }

  // Normalize
  const payload = {
    email: data.email.toLowerCase(),
    name: data.name || null,
    businessName: data.business_name || null,
    category: data.category || null,
    chatsPerDay: data.chats_per_day ?? null,
    whatsapp: data.whatsapp || null,
    notes: data.notes || null,
    consent: !!data.consent,
    utmSource: data.utm_source || null,
    utmMedium: data.utm_medium || null,
    utmCampaign: data.utm_campaign || null,
    referrer: data.referrer || req.headers.get('referer') || null,
    ip: ip || null,
  }

  const prisma = await getPrisma()

  try {
    if (prisma) {
      const existing = await prisma.waitlistSignup.findUnique({ where: { email: payload.email } })
      if (existing) {
        await prisma.waitlistSignup.update({
          where: { email: payload.email },
          data: { ...payload },
        })
        return NextResponse.json({ success: true, message: 'Kamu sudah terdaftar. Kami akan kabari saat siap.' })
      }
      await prisma.waitlistSignup.create({ data: payload as any })
    } else {
      await saveToFile(payload)
    }
  } catch (e) {
    // if unique violation or others, but keep user-friendly
    return NextResponse.json({ success: true, message: 'Kamu sudah terdaftar. Kami akan kabari saat siap.' })
  }

  return NextResponse.json({ success: true, message: 'Terima kasih! Kamu berhasil masuk waitlist. Kami akan hubungi saat siap.' })
}
