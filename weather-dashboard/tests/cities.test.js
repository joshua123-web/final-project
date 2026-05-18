const request = require('supertest');
const app = require('../server/index');

describe('GET /api/cities', () => {
  it('returns an array (even if empty)', async () => {
    if (!process.env.SUPABASE_URL || process.env.SUPABASE_URL.includes('your-project-id')) {
      console.warn('Skipping Supabase test: credentials not set');
      return;
    }
    const res = await request(app).get('/api/cities');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

describe('POST /api/cities', () => {
  it('returns 400 when city_name is missing', async () => {
    const res = await request(app)
      .post('/api/cities')
      .send({ country: 'US' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('saves a city and returns it (requires Supabase)', async () => {
    if (!process.env.SUPABASE_URL || process.env.SUPABASE_URL.includes('your-project-id')) {
      console.warn('Skipping Supabase test: credentials not set');
      return;
    }
    const res = await request(app)
      .post('/api/cities')
      .send({ city_name: 'Test City', country: 'TC' });
    expect(res.status).toBe(201);
    expect(res.body.data).toHaveProperty('city_name', 'Test City');
  });
});
