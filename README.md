# ☎️ Contact App

A full-stack contact management application built with React and Node.js, featuring user authentication and CRUD operations for managing contacts.

---

## ✨ Features

- **User Authentication**: Secure registration and login system with JWT tokens
- **Contact Management**: Create, read, update, and delete contacts
- **Responsive Design**: Modern UI built with React and Tailwind CSS
- **Form Validation**: Client-side and server-side validation
- **Secure API**: Protected routes with authentication middleware

---

## Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Context** for state management
- **Custom UI Components** (Button, Card, Input)

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** enabled for cross-origin requests

---

## 📁 Project Structure

```
contact-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context providers
│   │   ├── services/      # API service functions
│   │   └── lib/          # Utility functions
│   └── ...
├── server/                # Node.js backend
│   ├── controllers/       # Route handlers
│   ├── models/           # Mongoose models
│   ├── utils/            # Middleware and utilities
│   └── testing/          # Test files
└── ...
```
---

## API Endpoints

### Authentication
- `POST /api/login` - User login
- `POST /api/users` - User registration

### Contacts (Protected Routes)
- `GET /api/contacts` - Get all user contacts
- `POST /api/contacts` - Create a new contact
- `PUT /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact

---

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sponaiyur/contact-app
   cd contact-app
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   cd ..
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   TEST_URI=your_test_mongodb_connection_string
   SECRET=your_jwt_secret_key
   PORT=3001
   ```

4. **Start the development servers**
   ```bash
   # Start both client and server concurrently
   npm run start-local
   
   # Or run them separately:
   # Terminal 1 - Backend server
   npm run server
   
   # Terminal 2 - Frontend client
   npm run client
   ```

5. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

---

## Available Scripts

### Root Package
- `npm start` - Start production server
- `npm run dev` - Start development server with hot reload
- `npm test` - Run tests
- `npm run start-local` - Start both client and server locally
- `npm run mock-start` - Start with JSON server mock backend

### Client Package
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

---

## Testing

The project includes API tests using Node.js test runner and Supertest:

```bash
# Run all tests
npm test

# Run tests locally (without cross-env)
npm run test-local
```
---

## Deployment

### Production Build
```bash
# Build the client
npm run build
```
---

### Environment Variables for Production
Make sure to set these environment variables in your deployment platform:
- `MONGO_URI` - MongoDB connection string
- `SECRET` - JWT secret key
- `NODE_ENV` - Set to 'production'

---

## 🛡️ License

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

This project is licensed under the [MIT License](LICENSE).

Feel free to use, modify and share — with proper attribution.

## 🙋‍♀️ Contributions

Pull requests are welcome! For any major changes, please open an issue on GitHub.

---