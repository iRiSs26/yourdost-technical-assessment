# Simple To-Do CRUD API

A RESTful API for managing to-do items built with Node.js and Express.

## Features

- ✅ GET /todos - Get all todos
- ✅ POST /todos - Create a new todo
- ✅ PUT /todos/:id - Update a todo
- ✅ DELETE /todos/:id - Delete a todo
- ✅ Input validation
- ✅ JSON file storage
- ✅ Proper HTTP status codes
- ✅ CORS enabled

## Setup Instructions

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. Server will run on `http://localhost:3000`

## API Endpoints

### GET /todos
Returns all todos.

**Response:**
```json
[
  {
    "id": 1234567890,
    "title": "Sample todo",
    "completed": false,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### POST /todos
Creates a new todo.

**Request Body:**
```json
{
  "title": "New todo",
  "completed": false
}
```

**Response:** `201 Created`
```json
{
  "id": 1234567890,
  "title": "New todo",
  "completed": false,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### PUT /todos/:id
Updates an existing todo.

**Request Body:**
```json
{
  "title": "Updated todo",
  "completed": true
}
```

**Response:** `200 OK`

### DELETE /todos/:id
Deletes a todo.

**Response:** `204 No Content`

## Data Storage

Data is stored in a local `todos.json` file that is automatically created when the server starts.

## Deployment

### Render
1. Connect GitHub repo to Render
2. Use `render.yaml` configuration
3. Deploy automatically

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`
3. Uses `vercel.json` configuration

### Railway
1. Connect GitHub repo
2. Auto-deploys from main branch

## Technologies Used

- Node.js
- Express.js
- File System (JSON storage)
- CORS middleware