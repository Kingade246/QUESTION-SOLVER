# Study Tracker Server

Node.js + Express backend for Study Tracker web app. Handles authentication, study logs, AI question solving, and user data storage.

## Features
- REST API for frontend
- MongoDB for data storage
- Firebase Admin for authentication
- OpenAI API integration

## Setup
1. Copy `.env.example` to `.env` and fill in your credentials.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## Endpoints
- `/api/auth` - Authentication
- `/api/study` - Study logs
- `/api/ai` - AI question solver

## Deployment
Use environment variables for secrets. Run with Node or a process manager like PM2.
