const express = require('express');
const router = express.Router();
const supabase = require('../supabase');


router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('saved_cities').select('*').order('created_at', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});


router.post('/', async (req, res) => {
  const { city_name, country } = req.body;
  if (!city_name) return res.status(400).json({ error: 'city_name is required' });

  const { data, error } = await supabase.from('saved_cities').insert([{ city_name, country }]).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});


router.delete('/:id', async (req, res) => {
  const { error } = await supabase.from('saved_cities').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ message: 'Deleted' });
});

module.exports = router;
