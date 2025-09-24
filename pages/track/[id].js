import { useRouter } from 'next/router'
import useSWR from 'swr'

const fetcher = (url) => fetch(url).then((res) => res.json())

export default function TrackDetails() {
  const router = useRouter()
  const { id } = router.query
  const { data, error } = useSWR(id ? `/api/tracks/${id}` : null, fetcher)

  if (error) return <div>Failed to load</div>
  if (!data) return <div>Loading...</div>

  return (
    <div className="container">
      <h1>{data.title}</h1>
      <p>Artist: {data.artist}</p>
      <p>Release Date: {data.releaseDate}</p>
      <p>Genre: {data.genre}</p>
      <p>Status: {data.status}</p>
    </div>
  )
}