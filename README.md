# Flight Management System

A full-stack Flight Management System built with React, Node.js, Express, and MongoDB.

![Dashboard](images/dashboard.svg)

## Features

- **Create Booking**: Add new passenger bookings with validation
- **View All Bookings**: Display all records in a table format
- **Search**: Find passengers by phone number
- **Update**: Edit passenger details (phone number remains immutable)
- **Delete**: Remove bookings with confirmation

## Tech Stack

![Tech Stack](images/tech-stack.svg)

- **Frontend**: React, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **HTTP Client**: Axios

## Application Screenshots

### Create Booking Form

![Create Booking](images/create-booking.svg)

Add new passenger bookings with comprehensive validation for all fields.

### All Bookings Table

![Bookings Table](images/bookings-table.svg)

View, edit, and delete all passenger bookings in a clean tabular format.

### Search Feature

![Search Feature](images/search-feature.svg)

Quickly find passengers by their unique phone number.

## Prerequisites

- Node.js (v16 or higher)
- MongoDB installed and running
- npm or yarn

## Installation & Setup

### 1. Start MongoDB

Make sure MongoDB is running on your system:
```bash
# Windows
net start MongoDB

# Or using MongoDB Compass/Atlas
```

### 2. Setup Backend

```bash
cd server
npm install
npm start
```

The server will run on `http://localhost:5000`

### 3. Setup Frontend

Open a new terminal:
```bash
cd client
npm install
npm start
```

The React app will run on `http://localhost:3000`

## Project Structure

```
flight-management-system/
├── server/
│   ├── models/
│   │   └── Passenger.js      # MongoDB Schema
│   ├── routes/
│   │   └── passengers.js     # API Routes
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── server.js             # Entry point
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PassengerForm.js    # Create/Edit form
│   │   │   ├── PassengerList.js    # Display table
│   │   │   └── SearchPassenger.js  # Search component
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   └── package.json
│
├── images/                    # Application screenshots
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/passengers` | Get all passengers |
| GET | `/api/passengers/search/:phoneNumber` | Search by phone |
| GET | `/api/passengers/:id` | Get passenger by ID |
| POST | `/api/passengers` | Create new passenger |
| PUT | `/api/passengers/:id` | Update passenger |
| DELETE | `/api/passengers/:id` | Delete passenger |

## Data Fields

| Field | Type | Validation |
|-------|------|------------|
| Passenger Name | String | Required |
| From | String | Required |
| To | String | Required |
| Booking Date | Date | Required |
| Departure Date & Time | Date | Required, must be before arrival |
| Arrival Date & Time | Date | Required, must be after departure |
| Phone Number | String | Required, Unique, 10-15 digits |
| Email | String | Required, Valid email format |

## Validation Rules

1. **Phone Number**: Must be unique, 10-15 digits
2. **Email**: Must be valid format
3. **Dates**: Arrival must be after departure
4. **Required Fields**: All fields are mandatory

## Usage

1. Open `http://localhost:3000` in your browser
2. Use the tabs to navigate between features:
   - **Create Booking**: Add new passengers
   - **All Bookings**: View and manage all records
   - **Search**: Find passengers by phone number

## License

MIT License
