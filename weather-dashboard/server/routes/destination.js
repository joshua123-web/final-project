const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');


router.get('/', async (req, res) => {
  const { country } = req.query;
  if (!country) return res.status(400).json({ error: 'country is required' });

  try {
    const r = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(country)}?fields=name,capital,region,currencies,languages,flags,population`);
    if (!r.ok) return res.status(404).json({ error: 'Country not found' });

    const data = await r.json();
    const c = data[0];
    res.json({
      name: c.name.common,
      capital: c.capital?.[0] || 'N/A',
      region: c.region,
      population: c.population.toLocaleString(),
      currencies: Object.values(c.currencies).map(x => x.name).join(', '),
      languages: Object.values(c.languages).join(', '),
      flag: c.flags.png,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch destination' });
  }
});

module.exports = router;
