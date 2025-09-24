import useSWR from 'swr'
import Link from 'next/link'

const fetcher = (url) => fetch(url).then((res) => res.json())

export default function Dashboard() {
  const { data, error, mutate } = useSWR('/api/tracks', fetcher)

  if (error) return <div>Failed to load</div>
  if (!data) return <div>Loading...</div>

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <Link href="/upload">Upload New Track</Link>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Artist</th>
            <th>Release Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map(track => (
            <tr key={track.id}>
              <td><Link href={`/track/${track.id}`}>{track.title}</Link></td>
              <td>{track.artist}</td>
              <td>{track.releaseDate}</td>
              <td>{track.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}