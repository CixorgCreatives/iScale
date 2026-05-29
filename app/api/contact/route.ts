import { NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  website: z.string().url().or(z.literal('')).optional(),
  service: z.enum(['content', 'marketing', 'consulting']).optional(),
  adSpend: z.enum(['10k-20k', '20k-50k', '50k+']).optional(),
  message: z.string().min(10),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = schema.parse(body)

    // TODO: Replace with Resend integration
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'hello@iscale.io',
    //   to: 'hello@iscale.io',
    //   subject: `New inquiry from ${data.name}`,
    //   html: `<p>${JSON.stringify(data, null, 2)}</p>`,
    // })

    console.log('[contact form]', data)

    return NextResponse.json({ success: true })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.issues }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
