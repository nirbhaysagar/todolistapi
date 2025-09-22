import request from 'supertest';
import app from '../src/index.js';

describe('Task API', () => {
    test('GET /api/tasks should return all tasks', async () => {
        const response = await request(app).get('/api/tasks');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body.tasks)).toBe(true);
    });

    test('POST /api/tasks should create a new task', async () => {
        const taskData = {
            title: 'Test Task',
            description: 'Test Description',
            dueDate: new Date()
        };

        const response = await request(app)
            .post('/api/tasks')
            .send(taskData);

        expect(response.status).toBe(201);
        expect(response.body.task.title).toBe('Test Task');
    });
});