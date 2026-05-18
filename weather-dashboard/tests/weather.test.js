const request = require('supertest');
const app = require('../server/index');

describe('GET /api/weather', () => {
  it('returns 400 when city parameter is missing', async () => {
    const res = await request(app).get('/api/weather');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('returns weather object with expected fields for a valid city', async () => {
    
    if (!process.env.WEATHERSTACK_API_KEY || process.env.WEATHERSTACK_API_KEY === 'your_weatherstack_api_key_here') {
      console.warn('Skipping live API test: WEATHERSTACK_API_KEY not set');
      return;
    }
    const res = await request(app).get('/api/weather?city=London');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('location');
    expect(res.body).toHaveProperty('temperature');
    expect(res.body).toHaveProperty('humidity');
    expect(res.body).toHaveProperty('wind_speed');
    expect(res.body).toHaveProperty('description');
  });
});
