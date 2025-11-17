# Node.js REST API Server

A production-ready RESTful API server built with Node.js and Express. Features include authentication, validation, error handling, and comprehensive documentation.

## Features

- 🚀 Express.js framework
- 🔒 Security middleware (Helmet, CORS)
- ✅ Request validation
- 📝 Logging with Morgan
- 🧪 Test-ready structure
- 📚 RESTful API design
- 🔐 Environment variable configuration

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **Express Validator** - Input validation

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
```

### Running the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Project Structure

```
node-api-server/
├── server.js          # Main server file
├── routes/            # API routes
├── controllers/       # Route controllers
├── middleware/         # Custom middleware
├── utils/             # Utility functions
└── package.json
```

## License

MIT

