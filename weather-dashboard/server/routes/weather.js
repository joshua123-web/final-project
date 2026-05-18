const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');


router.get('/', async (req, res) => {
  const { city } = req.query;
  if (!city) return res.status(400).json({ error: 'city is required' });

  try {
    const url = `http://api.weatherstack.com/current?access_key=${process.env.WEATHERSTACK_API_KEY}&query=${encodeURIComponent(city)}&units=f`;
    const data = await fetch(url).then(r => r.json());
    if (data.error) return res.status(404).json({ error: data.error.info });

    res.json({
      location: data.location.name,
      country: data.location.country,
      temperature: data.current.temperature,
      feels_like: data.current.feelslike,
      description: data.current.weather_descriptions[0],
      icon: data.current.weather_icons[0],
      humidity: data.current.humidity,
      wind_speed: data.current.wind_speed,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});

module.exports = router;
