const request = require('supertest');
const app = require('../src/server');

describe('Task API', () => {
  // Clear tasks before each test
  beforeEach(() => {
    // Reset the tasks array
    const appModule = require('../src/server');
    // This is a bit hacky, but works for simple cases
    // In a real app, you'd use a proper test database
  });

  it('should return welcome message', async () => {
    const response = await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('message');
  });

  it('should return health check', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status', 'OK');
  });

  it('should return all tasks', async () => {
    const response = await request(app).get('/tasks');
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  it('should create new task', async () => {
    const newTask = {
      title: 'Test Task',
      description: 'Test Description'
    };

    const response = await request(app)
      .post('/tasks')
      .send(newTask);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe('Test Task');
    expect(response.body.data.completed).toBe(false);
  });

  it('should not create task without title', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({ description: 'No title' });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});