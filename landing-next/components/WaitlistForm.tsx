"use client"

import { useEffect, useMemo, useState } from 'react'

function getSearchParam(name: string) {
  if (typeof window === 'undefined') return ''
  const params = new URLSearchParams(window.location.search)
  return params.get(name) || ''
}

function clsx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export default function WaitlistForm() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [consent, setConsent] = useState(false)
  const [honeypot, setHoneypot] = useState('')

  const utm = useMemo(() => ({
    utm_source: getSearchParam('utm_source'),
    utm_medium: getSearchParam('utm_medium'),
    utm_campaign: getSearchParam('utm_campaign'),
    referrer: typeof document !== 'undefined' ? document.referrer : '',
  }), [])

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = new FormData(e.currentTarget)
    if (!consent) {
      setLoading(false)
      setError('Mohon centang persetujuan terlebih dahulu')
      return
    }

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.get('email'),
          name: form.get('name'),
          business_name: form.get('business_name'),
          category: form.get('category'),
          chats_per_day: form.get('chats_per_day'),
          whatsapp: form.get('whatsapp'),
          notes: form.get('notes'),
          consent,
          website: honeypot,
          ...utm,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data?.message || 'Terjadi kesalahan. Coba lagi ya.')
      } else {
        setMessage(data?.message || 'Terima kasih!')
      }
    } catch (err) {
      setError('Gagal mengirim. Periksa koneksi internet kamu ya.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Email<span className="text-red-500">*</span></label>
            <input name="email" type="email" required className="mt-1 w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-brand px-3 py-2" placeholder="email@bisnis.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Nama</label>
            <input name="name" type="text" className="mt-1 w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-brand px-3 py-2" placeholder="Nama kamu" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Nama Bisnis</label>
            <input name="business_name" type="text" className="mt-1 w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-brand px-3 py-2" placeholder="Contoh: Toko Skincare A" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Kategori</label>
            <select name="category" className="mt-1 w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-brand px-3 py-2">
              <option value="fashion">Fashion</option>
              <option value="skincare">Skincare</option>
              <option value="fnb">F&B</option>
              <option value="other">Lainnya</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Rata-rata chat/hari</label>
            <input name="chats_per_day" type="number" min={0} className="mt-1 w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-brand px-3 py-2" placeholder="cth: 50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">WhatsApp (opsional)</label>
            <input name="whatsapp" type="text" className="mt-1 w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-brand px-3 py-2" placeholder="08xxx" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Catatan (opsional)</label>
          <textarea name="notes" rows={3} className="mt-1 w-full rounded-lg border-slate-300 focus:ring-2 focus:ring-brand px-3 py-2" placeholder="Kebutuhan atau pertanyaan kamu"></textarea>
        </div>

        {/* Honeypot */}
        <div className="hidden">
          <label>Website</label>
          <input type="text" value={honeypot} onChange={(e)=>setHoneypot(e.target.value)} autoComplete="off" tabIndex={-1} />
        </div>

        <div className="flex items-start gap-2">
          <input id="consent" type="checkbox" checked={consent} onChange={(e)=>setConsent(e.target.checked)} className="mt-1 h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand" />
          <label htmlFor="consent" className="text-sm text-slate-700">Saya setuju dihubungi via email/WhatsApp untuk update produk dan uji coba. Bisa berhenti kapan saja.</label>
        </div>

        <button type="submit" disabled={loading} className={clsx("w-full md:w-auto inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-white font-semibold shadow hover:bg-brand-dark transition", loading && 'opacity-60 cursor-not-allowed')}>
          {loading ? 'Mengirim...' : 'Gabung Waitlist'}
        </button>

        {message ? (
          <p className="text-green-700 bg-green-50 border border-green-200 rounded p-3 text-sm">{message}</p>
        ) : null}
        {error ? (
          <p className="text-red-700 bg-red-50 border border-red-200 rounded p-3 text-sm">{error}</p>
        ) : null}
      </form>
    </div>
  )
}
