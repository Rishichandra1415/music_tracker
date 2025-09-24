import { useState } from 'react'
import { useRouter } from 'next/router'

export default function UploadPage() {
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [releaseDate, setReleaseDate] = useState('')
  const [genre, setGenre] = useState('')
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    await fetch('/api/tracks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, artist, releaseDate, genre })
    })
    router.push('/dashboard')
  }

  return (
    <div className="container">
      <h1>Upload Track</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Track Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Artist Name" value={artist} onChange={(e) => setArtist(e.target.value)} />
        <input type="date" value={releaseDate} onChange={(e) => setReleaseDate(e.target.value)} />
        <input placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}