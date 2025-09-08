import { useState } from 'react'

export default function Purchase() {
  const [item, setItem] = useState('')
  const [amount, setAmount] = useState('')

  async function submit(e: any) {
    e.preventDefault()
    const res = await fetch('/api/purchase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ item, amount })
    })
    if (res.ok) alert('Saved')
    else alert('Error')
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Purchase</h2>
        <input placeholder="Item" value={item} onChange={e => setItem(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} className="w-full p-2 border rounded mb-3" />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Save</button>
      </form>
    </div>
  )
}
