# Customer Management Dashboard

## Project Summary

This assignment is a complete full-stack Customer Management Dashboard. The app allows users to manage customer contacts by creating, viewing, and deleting customers through a modern web interface.

The frontend is built with React, Vite, and Tailwind CSS. The backend is a lightweight Express API that stores customer data in memory. This project demonstrates how to connect a React application to a REST API, handle form validation, and render data in a responsive table layout.

## What the App Does

- Displays the total number of customers on the dashboard
- Adds a new customer with Name, Email, and Phone fields
- Validates form input and shows errors for missing or invalid data
- Displays a clean customer table with columns for Name, Email, Phone, and Delete action
- Deletes customers from the list with a Delete button
- Uses smooth UI feedback for loading, success, and error states

## Technology Used

- Frontend
  - React
  - Vite
  - Tailwind CSS
  - Axios
  - React Icons
- Backend
  - Node.js
  - Express.js
  - CORS
- Storage
  - In-memory data storage (no database)

## Repository Structure

```
backend/
  server.js
  routes/
    customers.js
  controllers/
    customersController.js
  package.json
frontend/
  package.json
  vite.config.js
  tailwind.config.js
  postcss.config.js
  index.html
  src/
    main.jsx
    App.jsx
    api.js
    index.css
    components/
      CustomerForm.jsx
      CustomerTable.jsx
README.md
.gitignore
```

## How to Run the Project

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` folder.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the backend server.
4. The API will be available at `http://localhost:4000`.

### 2. Frontend Setup

1. Open a terminal and navigate to the `frontend` folder.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the frontend development server.
4. Open the URL shown in the terminal, usually `http://localhost:5173`.

## Live Demo

- Frontend: https://arali-assignment.vercel.app/
- Backend API: https://arali-assignment.onrender.com

## API Endpoints

### GET /customers

Fetch all customers.

Response example:

```json
{
  "customers": [
    {
      "id": "1",
      "name": "Jane Doe",
      "email": "jane@company.com",
      "phone": "(123) 456-7890"
    }
  ]
}
```

### POST /customers

Create a new customer.

Request body example:

```json
{
  "name": "Jayesh Phale",
  "email": "jayeshphale5@gmail.com",
  "phone": "(91) 8975142143"
}
```

Success response example:

```json
{
  "customer": {
    "id": "2",
    "name": "Jayesh Phale",
    "email": "jayeshphale5@gmail.com",
    "phone": "(91) 8975142143"
  }
}
```

### DELETE /customers/:id

Remove a customer by ID.

Success response example:

```json
{
  "message": "Customer deleted successfully"
}
```

## User Experience and Flow

1. The dashboard header shows the application name and total customer count.
2. Clicking `Add Customer` reveals the customer form.
3. The user fills in name, email, and phone.
4. The form validates input and displays errors if needed.
5. After saving, the added customer appears in the customer list.
6. The list includes a `Delete` button to delete any customer immediately.

## Notes

- Customer data is stored only in memory. If the backend server restarts, all customers are lost.
- The backend validates email format and required fields before saving a customer.
- The frontend handles empty states and loading states to keep the UI clear.

## Possible Improvements

- Add database persistence using MongoDB, SQLite, or another database.
- Allow editing customer details.
- Add search, filter, and pagination features.
- Add authentication and user accounts.
- Add unit tests and integration tests for frontend and backend.

## Conclusion

This assignment demonstrates a functional full-stack dashboard with React and Express. It includes customer creation, display, and deletion, as well as clean UI patterns and responsive design. The project can be extended with persistent storage and additional management features.
