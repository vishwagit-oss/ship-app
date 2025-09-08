import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function Result() {
  const { data } = useSWR('/api/results', fetcher)
  const results = data?.results || []

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-96">
        <h2 className="text-xl font-bold mb-4">Results</h2>
        <div className="bg-white rounded shadow">
          {results.length === 0 ? <div className="p-4">No results</div> :
            results.map((r: any) => (
              <div key={r.id} className="p-3 border-b last:border-none flex justify-between">
                <div>{r.type}</div>
                <div>{r.detail}</div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}
