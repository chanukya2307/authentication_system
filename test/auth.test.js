const request = require('supertest');
const expect = require('chai').expect;
const app = require('../server'); // uses exported app

describe('Auth API (Atlas)', () => {
  const email = `testuser_${Date.now()}@example.com`;
  const password = 'password123';

  it('registers user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test', email, password })
      .set('Accept', 'application/json');
    expect(res.status).to.be.oneOf([200,201]);
    expect(res.body.user).to.exist;
  });

  it('logs in user and sets cookie', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email, password });
    expect(res.status).to.equal(200);
    expect(res.headers['set-cookie']).to.exist;
  });

  it('accesses protected /me with cookie', async () => {
    const login = await request(app).post('/api/auth/login').send({ email, password });
    const cookie = login.headers['set-cookie'][0].split(';')[0];
    const me = await request(app).get('/api/auth/me').set('Cookie', cookie);
    expect(me.status).to.equal(200);
    expect(me.body.email).to.equal(email);
  });
});
