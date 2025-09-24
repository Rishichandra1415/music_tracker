let tracks = [
  { id: 1, title: 'Song One', artist: 'Artist A', releaseDate: '2023-01-01', genre: 'Pop', status: 'Published' },
  { id: 2, title: 'Song Two', artist: 'Artist B', releaseDate: '2023-02-01', genre: 'Rock', status: 'Pending' }
]

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(tracks)
  } else if (req.method === 'POST') {
    const newTrack = { id: Date.now(), status: 'Pending', ...req.body }
    tracks.push(newTrack)
    res.status(201).json(newTrack)
  }
}