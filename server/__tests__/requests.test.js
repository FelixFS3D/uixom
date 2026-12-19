require('./helpers/testDatabase.cjs')(process.env.MONGODB_URI);

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const User = require('../models/User');
const Request = require('../models/Request');
const jwt = require('jsonwebtoken');
const { jwt: jwtConfig } = require('../config');
require('../testSetup');

// Helper to generate a valid JWT for testing
const generateTestToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    jwtConfig.secret,
    { expiresIn: '1h' }
  );
};

let adminToken;
let adminUser;

beforeAll(async () => {
  // Clean up leftover test users from previous runs
  await User.deleteMany({ email: { $in: ['testadmin@test.com'] } });

  // Create test admin user
  adminUser = await User.create({
    name: 'Test Admin',
    email: 'testadmin@test.com',
    password: 'password123',
    role: 'admin',
  });

  adminToken = generateTestToken(adminUser);
});

afterAll(async () => {
  try {
    await User.deleteMany({ email: { $in: ['testadmin@test.com'] } });
  } catch {
    // Connection may already be closed by testSetup
  }
});

describe('GET /', () => {
  it('should return API welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Uixom API');
  });
});

describe('POST /api/requests', () => {
  it('should create a new request with valid data (public, no auth needed)', async () => {
    const newRequest = {
      name: 'Juan Pérez',
      phone: '+34 123456789',
      email: 'juan@example.com',
      description: 'Necesito una página web para mi negocio de restauración.'
    };

    const res = await request(app)
      .post('/api/requests')
      .send(newRequest);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('_id');
    expect(res.body.name).toBe(newRequest.name);
    expect(res.body.email).toBe(newRequest.email);
  });

  it('should create a request without a phone number', async () => {
    const res = await request(app)
      .post('/api/public/requests')
      .send({
        name: 'Juan Pérez',
        email: 'juan@example.com',
        description: 'Necesito una página web para mi negocio.'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.phone).toBeUndefined();
  });

  it('should return 400 if name is missing', async () => {
    const invalidRequest = {
      phone: '+34 123456789',
      email: 'juan@example.com',
      description: 'Necesito una página web.'
    };

    const res = await request(app)
      .post('/api/requests')
      .send(invalidRequest);

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('errors');
  });

  it('should return 400 if email is invalid', async () => {
    const invalidRequest = {
      name: 'Juan Pérez',
      phone: '+34 123456789',
      email: 'invalid-email',
      description: 'Necesito una página web.'
    };

    const res = await request(app)
      .post('/api/requests')
      .send(invalidRequest);

    expect(res.statusCode).toBe(400);
  });
});

describe('GET /api/requests', () => {
  it('should return 401 without auth token', async () => {
    const res = await request(app).get('/api/requests');
    expect(res.statusCode).toBe(401);
  });

  it('should return requests for authenticated admin', async () => {
    const res = await request(app)
      .get('/api/requests')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('requests');
    expect(res.body).toHaveProperty('pagination');
    expect(Array.isArray(res.body.requests)).toBe(true);
  });
});

describe('GET /api/requests/stats', () => {
  const statsFixtures = [
    {
      name: 'Panel New High',
      phone: '+34 600 111 111',
      email: 'panel-new-high@example.com',
      description: 'Solicitud para probar el panel',
      status: 'new',
      priority: 'high',
    },
    {
      name: 'Panel Progress Medium',
      phone: '+34 600 222 222',
      email: 'panel-progress-medium@example.com',
      description: 'Solicitud en progreso',
      status: 'in_progress',
      priority: 'medium',
    },
    {
      name: 'Panel Done Low',
      phone: '+34 600 333 333',
      email: 'panel-done-low@example.com',
      description: 'Solicitud completada',
      status: 'done',
      priority: 'low',
    },
    {
      name: 'Panel New Urgent',
      phone: '+34 600 444 444',
      email: 'panel-new-urgent@example.com',
      description: 'Segunda solicitud nueva',
      status: 'new',
      priority: 'urgent',
    },
  ];

  beforeAll(async () => {
    await Request.deleteMany({ email: { $in: statsFixtures.map((item) => item.email) } });
    await Request.insertMany(statsFixtures);
  });

  afterAll(async () => {
    await Request.deleteMany({
      email: { $in: statsFixtures.map((item) => item.email) },
    });
  });

  it('should return aggregated totals for admins', async () => {
    const res = await request(app)
      .get('/api/requests/stats')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status');
    expect(res.body).toHaveProperty('priority');
    const expectedStatus = statsFixtures.reduce((acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    }, {});
    const expectedPriority = statsFixtures.reduce((acc, item) => {
      acc[item.priority] = (acc[item.priority] || 0) + 1;
      return acc;
    }, {});

    Object.entries(expectedStatus).forEach(([key, count]) => {
      expect(res.body.status[key]).toBeGreaterThanOrEqual(count);
    });
    Object.entries(expectedPriority).forEach(([key, count]) => {
      expect(res.body.priority[key]).toBeGreaterThanOrEqual(count);
    });
    expect(res.body.totals.requests).toBeGreaterThanOrEqual(statsFixtures.length);
    expect(typeof res.body.generatedAt).toBe('string');
  });
});

describe('GET /api/requests sorting', () => {
  const sortFixtures = [
    {
      name: 'Sort Cancelled',
      phone: '+34 610 000 001',
      email: 'sort-cancelled@example.com',
      description: 'Solicitud cancelada para ordenar',
      status: 'cancelled',
      priority: 'medium',
    },
    {
      name: 'Sort Done',
      phone: '+34 610 000 002',
      email: 'sort-done@example.com',
      description: 'Solicitud finalizada para ordenar',
      status: 'done',
      priority: 'low',
    },
    {
      name: 'Sort In Progress',
      phone: '+34 610 000 003',
      email: 'sort-inprogress@example.com',
      description: 'Solicitud en progreso para ordenar',
      status: 'in_progress',
      priority: 'high',
    },
  ];

  beforeAll(async () => {
    await Request.deleteMany({ email: { $in: sortFixtures.map((item) => item.email) } });
    await Request.insertMany(sortFixtures);
  });

  afterAll(async () => {
    await Request.deleteMany({ email: { $in: sortFixtures.map((item) => item.email) } });
  });

  it('should sort by status ascending when requested', async () => {
    const res = await request(app)
      .get('/api/requests?sortBy=status&sortOrder=asc')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    const fixtureEmails = sortFixtures.map((item) => item.email);
    const filteredStatuses = res.body.requests
      .filter((reqItem) => fixtureEmails.includes(reqItem.email))
      .map((reqItem) => reqItem.status);

    // Alphabetical order: cancelled < done < in_progress
    expect(filteredStatuses).toEqual(['cancelled', 'done', 'in_progress']);
    expect(res.body.sort).toEqual({ sortBy: 'status', sortOrder: 'asc' });
  });
});

describe('Request assignment', () => {
  let enquiry;
  let client;
  let inactiveAdmin;

  beforeAll(async () => {
    enquiry = await Request.create({ name: 'Assignment Test', email: 'assignment-test@example.com', description: 'Testing request assignment' });
    client = await User.create({ name: 'Assignment Client', email: 'assignment-client@example.com', password: 'password123', role: 'client' });
    inactiveAdmin = await User.create({ name: 'Inactive Admin', email: 'assignment-inactive@example.com', password: 'password123', role: 'admin', isActive: false });
  });

  afterAll(async () => {
    await Request.deleteOne({ _id: enquiry._id });
    await User.deleteMany({ _id: { $in: [client._id, inactiveAdmin._id] } });
  });

  it('assigns an active administrator and allows unassignment', async () => {
    const assigned = await request(app).patch(`/api/requests/${enquiry._id}`)
      .set('Authorization', `Bearer ${adminToken}`).send({ assignedTo: adminUser._id });
    expect(assigned.statusCode).toBe(200);
    expect(assigned.body.assignedTo._id).toBe(adminUser._id.toString());

    const unassigned = await request(app).patch(`/api/requests/${enquiry._id}`)
      .set('Authorization', `Bearer ${adminToken}`).send({ assignedTo: null });
    expect(unassigned.statusCode).toBe(200);
    expect(unassigned.body.assignedTo).toBeNull();
  });

  it('updates status and priority and saves an internal note', async () => {
    const updated = await request(app).patch(`/api/requests/${enquiry._id}`)
      .set('Authorization', `Bearer ${adminToken}`).send({ status: 'in_progress', priority: 'high' });
    expect(updated.statusCode).toBe(200);
    expect(updated.body.status).toBe('in_progress');
    expect(updated.body.priority).toBe('high');

    const note = await request(app).post(`/api/requests/${enquiry._id}/notes`)
      .set('Authorization', `Bearer ${adminToken}`).send({ text: 'Follow up by email' });
    expect(note.statusCode).toBe(201);
    expect(note.body).toEqual(expect.arrayContaining([expect.objectContaining({ text: 'Follow up by email' })]));
  });

  it.each(['invalid', 'client', 'inactive'])('rejects invalid assignee: %s', async (kind) => {
    const value = kind === 'client' ? client._id : kind === 'inactive' ? inactiveAdmin._id : 'invalid';
    const res = await request(app).patch(`/api/requests/${enquiry._id}`)
      .set('Authorization', `Bearer ${adminToken}`).send({ assignedTo: value });
    expect(res.statusCode).toBe(400);
  });
});

describe('User access management', () => {
  let superAdmin;
  let superToken;
  let client;

  beforeAll(async () => {
    superAdmin = await User.create({ name: 'Test Super Admin', email: 'dashboard-super@example.com', password: 'password123', role: 'super_admin' });
    client = await User.create({ name: 'Test Client', email: 'dashboard-client@example.com', password: 'password123', role: 'client' });
    superToken = generateTestToken(superAdmin);
  });

  afterAll(async () => {
    await User.deleteMany({ _id: { $in: [superAdmin._id, client._id] } });
  });

  it('allows a super admin to change role and activate or deactivate a user', async () => {
    const updated = await request(app).put(`/api/users/${client._id}`)
      .set('Authorization', `Bearer ${superToken}`).send({ role: 'admin', isActive: false });
    expect(updated.statusCode).toBe(200);
    expect(updated.body.user.role).toBe('admin');
    expect(updated.body.user.isActive).toBe(false);
    const activated = await request(app).put(`/api/users/${client._id}`)
      .set('Authorization', `Bearer ${superToken}`).send({ isActive: true });
    expect(activated.statusCode).toBe(200);
    expect(activated.body.user.isActive).toBe(true);
  });

  it('allows a super admin to create an administrator', async () => {
    const res = await request(app).post('/api/users')
      .set('Authorization', `Bearer ${superToken}`)
      .send({ name: 'New Admin', email: 'dashboard-created@example.com', password: 'long-test-password', role: 'admin' });
    expect(res.statusCode).toBe(201);
    expect(res.body.user.role).toBe('admin');
    expect(res.body.user.password).toBeUndefined();
    await User.deleteOne({ _id: res.body.user._id });
  });

  it('rejects short passwords and passwords exceeding the bcrypt byte limit', async () => {
    for (const password of ['short', 'é'.repeat(40)]) {
      const res = await request(app).post('/api/users')
        .set('Authorization', `Bearer ${superToken}`)
        .send({ name: 'New Admin', email: 'dashboard-created@example.com', password, role: 'admin' });
      expect(res.statusCode).toBe(400);
    }
  });

  it('prevents self-demotion and self-deactivation', async () => {
    for (const change of [{ role: 'client' }, { isActive: false }]) {
      const res = await request(app).put(`/api/users/${superAdmin._id}`)
        .set('Authorization', `Bearer ${superToken}`).send(change);
      expect(res.statusCode).toBe(400);
    }
  });

  it('prevents an admin from promoting a user to admin', async () => {
    const res = await request(app).put(`/api/users/${client._id}`)
      .set('Authorization', `Bearer ${adminToken}`).send({ role: 'admin' });
    expect(res.statusCode).toBe(403);
  });

  it('preserves a password on profile edits and hashes a new password', async () => {
    const user = await User.findById(client._id).select('+password');
    user.name = 'Updated Client';
    await user.save();
    expect(await user.comparePassword('password123')).toBe(true);

    user.password = 'new-test-password';
    await user.save();
    const saved = await User.findById(client._id).select('+password');
    expect(await saved.comparePassword('new-test-password')).toBe(true);
    expect(await saved.comparePassword('password123')).toBe(false);
  });
});

describe('Auth Endpoints', () => {
  it('POST /api/auth/login - should login with valid admin credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'testadmin@test.com',
        password: 'password123',
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe('testadmin@test.com');
  });

  it('POST /api/auth/login - should reject invalid password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'testadmin@test.com',
        password: 'wrongpassword',
      });

    expect(res.statusCode).toBe(401);
  });

  it('GET /api/auth/me - should return current user profile', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.email).toBe('testadmin@test.com');
    expect(res.body.role).toBe('admin');
  });

  it('GET /api/auth/me - should return 401 without token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.statusCode).toBe(401);
  });
});
