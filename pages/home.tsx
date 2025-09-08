import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Home() {
  const router = useRouter()
  async function logout() {
    await fetch('/api/logout', { method: 'POST' })
    router.push('/')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-6">Home</h1>
      <div className="grid grid-cols-1 gap-3 w-64">
        <Link href="/cargo-receiving"><a className="block bg-green-500 text-white py-2 rounded text-center">Cargo Receiving</a></Link>
        <Link href="/purchase"><a className="block bg-blue-500 text-white py-2 rounded text-center">Purchase</a></Link>
        <Link href="/result"><a className="block bg-purple-500 text-white py-2 rounded text-center">Result</a></Link>
      </div>
      <button onClick={logout} className="mt-6 bg-red-500 text-white py-2 px-4 rounded">Logout</button>
    </div>
  )
}
