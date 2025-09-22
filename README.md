# Todo List API

A RESTful API for managing todo tasks built with Node.js, Express.js, and MongoDB.

## Features

- ✅ Complete CRUD operations for tasks
- ✅ Input validation and error handling
- ✅ MongoDB integration with Mongoose
- ✅ Clean architecture with Service-Controller pattern
- ✅ Middleware for authentication and validation
- ✅ RESTful API design

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API documentation and endpoints list |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/:id` | Get a single task by ID |
| PUT | `/api/tasks/:id` | Update a task by ID |
| DELETE | `/api/tasks/:id` | Delete a task by ID |

## Task Schema

```javascript
{
  title: String (required, max 100 chars),
  description: String (optional, max 500 chars),
  status: String (enum: "pending", "completed", "in-progress", default: "pending"),
  priority: String (enum: "low", "medium", "high", default: "medium"),
  dueDate: Date (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd project-todolistapi
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
MONGO_URI=mongodb://localhost:27017/todolist
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-here
```

4. Start the server:
```bash
npm run dev
```

## Usage Examples

### Create a Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Node.js",
    "description": "Complete the todo list API project",
    "dueDate": "2024-12-31",
    "priority": "high"
  }'
```

### Get All Tasks
```bash
curl http://localhost:3000/api/tasks
```

### Update a Task
```bash
curl -X PUT http://localhost:3000/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Task",
    "status": "completed"
  }'
```

### Delete a Task
```bash
curl -X DELETE http://localhost:3000/api/tasks/TASK_ID
```

## Project Structure

```
src/
├── controllers/     # Request handlers
├── models/         # Database models
├── routes/         # API routes
├── services/       # Business logic
├── middleware/     # Custom middleware
└── database/       # Database connection
```

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware

## Development

```bash
# Start development server with nodemon
npm run dev

# Start production server
npm start

# Run tests
npm test
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.
