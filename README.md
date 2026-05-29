# Meeting Cost Calculator

A simple web app for estimating the real cost of meetings and saving meeting history. It includes a React frontend and a Node/Express backend with MongoDB persistence.

## Features

- Add participants and hourly rates
- Estimate total meeting cost based on duration
- Get a quick recommendation on meeting value
- Save meetings and view history

## Prerequisites

- Node.js 16+ installed
- MongoDB running locally or accessible remotely

## Backend Setup

1. Open a terminal in the `backend` folder.
2. Install dependencies:

```bash
cd backend
npm install
```

3. Start the backend server:

```bash
npm start
```

The backend will connect to MongoDB at `mongodb://127.0.0.1:27017/meetingCostDB` by default.

## Frontend Setup

1. Open a terminal in the `frontend` folder.
2. Install dependencies:

```bash
cd frontend
npm install
```

3. Start the frontend app:

```bash
npm start
```

The frontend should open in your browser, usually on `http://localhost:3000` or a nearby available port.

## Usage

- Open the frontend in your browser
- Add participants with hourly rates
- Enter meeting duration and agenda
- Save the meeting to record it in history
- Review past saved meetings in the history panel

## Notes

- If port `3000` is busy, React may prompt to use another port like `3001`.
- Make sure MongoDB is running before starting the backend.
