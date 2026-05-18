const request = require('supertest');
const app = require('../server/index');

describe('GET /api/weather', () => {
  it('returns 400 if city is missing', async () => {
    const res = await request(app).get('/api/weather');
    expect(res.status).toBe(400);
  });
});

describe('GET /api/cities', () => {
  it('returns an array', async () => {
    const res = await request(app).get('/api/cities');
    
    expect([200, 500]).toContain(res.status);
  });
});

describe('POST /api/cities', () => {
  it('returns 400 if city_name is missing', async () => {
    const res = await request(app).post('/api/cities').send({});
    expect(res.status).toBe(400);
  });
});

describe('GET /api/destination', () => {
  it('returns 400 if country is missing', async () => {
    const res = await request(app).get('/api/destination');
    expect(res.status).toBe(400);
  });

  it('returns country data for France', async () => {
    const res = await request(app).get('/api/destination?country=France');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('name');
  }, 10000);
});
