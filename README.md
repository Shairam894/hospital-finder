# Disease-Based Multi-Hospital Appointment Finder System

A simple React frontend application for finding and booking hospital appointments based on health conditions.

## Features

- **Home Page**: Welcome page with navigation and booking details display
- **Disease Selection**: Choose from common health conditions
- **Hospital List**: View available hospitals for treatment
- **Appointment Booking**: Select doctors and time slots
- **Admin Login**: Simple login interface (no authentication)
- **Admin Dashboard**: Manage hospitals, doctors, and appointments (UI only)

## Project Structure

```
hospital-finder/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Home.js
│   │   ├── DiseaseSelection.js
│   │   ├── HospitalList.js
│   │   ├── AppointmentBooking.js
│   │   ├── AdminLogin.js
│   │   └── AdminDashboard.js
│   ├── App.js
│   ├── data.js
│   ├── index.js
│   └── index.css
└── package.json
```

## Installation

1. Navigate to the project directory:
```bash
cd hospital-finder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit: `http://localhost:3000`

## Usage

1. Click "Find Hospital" on the home page
2. Select a disease from the dropdown
3. Choose a hospital from the list
4. Select a doctor and available time slot
5. Confirm your booking
6. View booking details on the home page

## Admin Access

- Click "Admin Login" on the home page
- Enter any username and password
- Access the admin dashboard to manage the system

## Technologies Used

- React 18
- React Router DOM 6
- CSS3
- Functional Components
- React Hooks (useState, useNavigate, useLocation)

## Notes

- This is a frontend-only application
- No backend or database integration
- Uses dummy data stored in data.js
- No real authentication implemented
- Beginner-friendly code with comments
