const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || 'PROD';

const movies = [
  { id: 1, title: "The Boys", category: "Prime Originals", rating: "8.7", year: 2024, img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80" },
  { id: 2, title: "Mirzapur", category: "Prime Originals", rating: "8.5", year: 2024, img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&q=80" },
  { id: 3, title: "Panchayat", category: "Prime Originals", rating: "9.0", year: 2024, img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&q=80" },
  { id: 4, title: "Interstellar", category: "Trending Now", rating: "8.7", year: 2014, img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500&q=80" },
  { id: 5, title: "Fallout", category: "Trending Now", rating: "8.4", year: 2024, img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80" },
  { id: 6, title: "Reacher", category: "Action & Thriller", rating: "8.1", year: 2024, img: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&q=80" }
];

app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', env: APP_ENV, service: 'primevideo-clone' });
});

app.get('/api/movies', (req, res) => {
  res.json({ env: APP_ENV, movies });
});

app.listen(PORT, () => console.log(`PrimeVideo Clone running on port ${PORT} (${APP_ENV})`));
