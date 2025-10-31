# Modern Todo Application

A full-stack todo application built with React, Node.js, and TailwindCSS featuring a clean, modern UI and real-time backend integration.

## Features

- ✨ Clean, modern UI with Tailwind CSS
- ➕ Add new todos with due dates
- ✓ Mark todos as completed
- 🗂 Separate views for active and completed todos
- 🗑️ Delete todos
- 💾 Persistent storage with backend API
- 📱 Responsive design for all devices

## Project Structure

```
todoApi/
├── frontend/                # React frontend application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── AddTodo.jsx       # Todo creation form
│   │   │   ├── AppName.jsx       # Application header
│   │   │   ├── TodoItem.jsx      # Individual todo item
│   │   │   ├── TodoItemsContainer.jsx  # Todo list container
│   │   │   └── welcomemsg.jsx    # Welcome message
│   │   ├── services/      # API service layer
│   │   │   └── itemService.js    # Backend API integration
│   │   └── index.css     # Tailwind CSS styles
│   ├── public/           # Static assets
│   └── package.json      # Frontend dependencies
│
└── backend/             # Node.js backend application
    ├── controllers/     # Request handlers
    │   ├── todoItemController.js  # Todo CRUD operations
    │   └── error.js              # Error handling
    ├── models/          # Database models
    │   └── todoItem.js           # Todo mongoose schema
    ├── routes/          # API routes
    │   └── todoItemRouter.js     # Todo endpoints
    ├── util/            # Utilities
    │   └── path.js              # Path helpers
    ├── app.js          # Express application setup
    └── package.json    # Backend dependencies
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd todoApi
   ```

2. Install frontend dependencies:

   ```bash
   cd frontend
   npm install
   ```

3. Install backend dependencies:
   ```bash
   cd ../backend
   npm install
   ```

### Running the Application

1. Start the backend server:

   ```bash
   cd backend
   npm start
   ```

   The API will be available at `http://localhost:3002`

2. In a new terminal, start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```
   Visit `http://localhost:5173` in your browser

## API Endpoints

- `GET /api/todo` - Get all todos
- `POST /api/todo` - Create a new todo
- `PUT /api/todo/:id/completed` - Mark a todo as completed
- `DELETE /api/todo/:id` - Delete a todo

## Tech Stack

### Frontend

- React
- TailwindCSS for styling
- React Icons
- Vite for build tooling

### Backend

- Node.js
- Express.js
- MongoDB for data storage

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- React Icons for the beautiful icon set
- TailwindCSS for the utility-first CSS framework
- The React and Node.js communities for excellent documentation and resources
