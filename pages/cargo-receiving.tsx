import { useState } from 'react'

export default function CargoReceiving() {
  const [date, setDate] = useState('')
  const [from, setFrom] = useState('')
  const [ig, setIg] = useState('')
  const [mt, setMt] = useState('')
  const [price, setPrice] = useState('')

  async function submit(e: any) {
    e.preventDefault()
    const res = await fetch('/api/cargo-receiving', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, from, ig, mt, price })
    })
    if (res.ok) {
      alert('Saved')
    } else {
      alert('Error')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Cargo Receiving</h2>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <input placeholder="From" value={from} onChange={e => setFrom(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <input placeholder="I.G." value={ig} onChange={e => setIg(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <input placeholder="M.T." value={mt} onChange={e => setMt(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <input placeholder="Price AED" value={price} onChange={e => setPrice(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <button className="w-full bg-green-600 text-white py-2 rounded">Save</button>
      </form>
    </div>
  )
}
