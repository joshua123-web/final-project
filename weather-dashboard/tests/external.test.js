const request = require('supertest');
const app = require('../server/index');

describe('GET /api/destination', () => {
  it('returns 400 when country parameter is missing', async () => {
    const res = await request(app).get('/api/destination');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns country info and attractions for a valid country', async () => {
    const res = await request(app).get('/api/destination?country=France');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('country');
    expect(res.body.country).toHaveProperty('name');
    expect(res.body.country).toHaveProperty('flag_svg');
    expect(res.body).toHaveProperty('attractions');
    expect(Array.isArray(res.body.attractions)).toBe(true);
  }, 10000); 

  it('returns 404 for an invalid country name', async () => {
    const res = await request(app).get('/api/destination?country=NotACountryXYZ123');
    expect(res.status).toBe(404);
  }, 10000);
});
