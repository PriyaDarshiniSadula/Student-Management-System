# Student Management System

A web-based Student Management System developed using Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript. The application provides a simple interface for managing student records by allowing users to add, update, delete, and search student information efficiently.

---

## Overview

The Student Management System is designed to simplify student record management. It enables users to perform CRUD (Create, Read, Update, Delete) operations through an intuitive web interface while storing data securely in a MongoDB database.

---

## Features

- Add new student records
- View all student records
- Update existing student information
- Delete student records
- Search students by different criteria
- Responsive and user-friendly interface
- MongoDB database integration

---

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose

---

## Project Structure

```text
Student-Management-System/
│
├── models/
├── public/
├── server.js
├── package.json
├── package-lock.json
└── node_modules/
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/Student-Management-System.git
```

Navigate to the project directory.

```bash
cd Student-Management-System
```

### Install dependencies

```bash
npm install
```

### Configure MongoDB

Make sure MongoDB is installed and running locally or update the MongoDB connection string in `server.js` with your MongoDB Atlas URI.

Example:

```javascript
mongodb://localhost:27017/studentdb
```

or

```javascript
mongodb+srv://<username>:<password>@cluster.mongodb.net/studentdb
```

### Run the application

```bash
node server.js
```

or

```bash
npm start
```

The application will typically run at:

```
http://localhost:3000
```

---

## Usage

1. Start the application.
2. Open the application in your web browser.
3. Add new student records.
4. View all existing records.
5. Update student details whenever required.
6. Delete records that are no longer needed.
7. Search for students quickly using the search functionality.

---

## How It Works

- The frontend collects student information from the user.
- Express.js handles incoming requests.
- Mongoose communicates with the MongoDB database.
- Student records are stored, retrieved, updated, and deleted as requested.
- Updated data is displayed instantly on the web interface.

---

## Future Enhancements

- User authentication and authorization
- Student profile image upload
- Attendance management
- Marks and grade management
- Dashboard with analytics
- Export student data to Excel or PDF
- Pagination and advanced filtering
- Cloud deployment using Render or Railway

---

## Requirements

- Node.js
- npm
- MongoDB

Install project dependencies using:

```bash
npm install
```

---

## Author

**Priya Darshini**
