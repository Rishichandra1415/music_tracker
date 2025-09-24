let tracks = [
  { id: 1, title: 'Song One', artist: 'Artist A', releaseDate: '2023-01-01', genre: 'Pop', status: 'Published' },
  { id: 2, title: 'Song Two', artist: 'Artist B', releaseDate: '2023-02-01', genre: 'Rock', status: 'Pending' }
]

export default function handler(req, res) {
  const { id } = req.query
  const track = tracks.find(t => t.id.toString() === id)
  if (track) {
    res.status(200).json(track)
  } else {
    res.status(404).json({ error: 'Track not found' })
  }
}