# User Directory Table

A React application that displays user data from the reqres.in API with search, sort, filter, and pagination features.

## Features

- ✅ Fetch and display users in table format
- ✅ Search by name or email
- ✅ Sort by first name or email
- ✅ Pagination support
- ✅ Filter by email domain
- ✅ Loading spinner
- ✅ Mobile responsive design

## Setup Instructions

1. Navigate to the project directory:
   ```bash
   cd frontend/user-directory
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Technologies Used

- React 18 with TypeScript
- Vite for build tooling
- CSS3 with Flexbox and Grid
- Fetch API for HTTP requests

## Data Source

- **Mock Data**: Uses sample user data (reqres.in API now requires authentication)
- **Pagination**: Simulated pagination with 6 users per page
- **Features**: All functionality works with mock data