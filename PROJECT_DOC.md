# Executive Summary
The ram-weather-optimizer-pro-max-plus-alt-11 project aims to optimize Windows 11's built-in Weather app RAM usage by providing real-time metrics and interactive dashboards. This project utilizes a FastAPI backend and a React frontend with Tailwind CSS for styling.

# Architecture Overview
The project consists of two main components: the FastAPI backend and the React frontend. The backend is responsible for handling API requests, storing data in-memory, and providing real-time metrics. The frontend is a React application that interacts with the backend API, displays real-time data, and provides an interactive dashboard.

## Backend Architecture
The FastAPI backend is designed to handle API requests, store data in-memory, and provide real-time metrics. The backend consists of the following components:
* API Endpoints: The backend provides API endpoints for interacting with the in-memory data store.
* In-Memory Data Store: The backend stores data in-memory using global Python variables.
* CORS Middleware: The backend uses CORS middleware to allow requests from the React dev server.

## Frontend Architecture
The React frontend is designed to interact with the backend API, display real-time data, and provide an interactive dashboard. The frontend consists of the following components:
* React Components: The frontend uses React components to display real-time data and provide an interactive dashboard.
* API Client: The frontend uses the `fetch` API to interact with the backend API.
* Tailwind CSS: The frontend uses Tailwind CSS for styling.

## End-to-End Flow Diagram
```mermaid
graph LR
    A[User] -->|Interacts with Frontend| B[React Frontend]
    B -->|Sends API Request| C[FastAPI Backend]
    C -->|Processes API Request| D[In-Memory Data Store]
    D -->|Returns Data| C
    C -->|Returns Data| B
    B -->|Displays Data| A
    C -->|Updates In-Memory Data Store| D
    D -->|Triggers Real-Time Metrics| C
    C -->|Returns Real-Time Metrics| B
    B -->|Displays Real-Time Metrics| A
```

# API Contracts
The backend provides the following API endpoints:
* `POST /reset`: Resets the in-memory data store.
* `POST /submit`: Submits data to the in-memory data store.
* `GET /metrics`: Returns real-time metrics from the in-memory data store.

# Frontend Component Architecture
The frontend consists of the following components:
* `App`: The main application component.
* `Dashboard`: The dashboard component that displays real-time data.
* `Metrics`: The metrics component that displays real-time metrics.
* `Form`: The form component that submits data to the backend API.

# Automated Testing Setup
The project uses Pytest for automated testing. The tests are designed to verify the API endpoints, in-memory data store, and frontend components.

# Step-by-Step Local Running Instructions
To run the project locally, follow these steps:
1. Install the backend packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`
3. Install the frontend packages: `cd frontend && npm install`
4. Start the frontend: `cd frontend && npm run dev`
5. Open the frontend in a web browser: `http://localhost:5173`

Note: CORS allows local communication between the frontend and backend by allowing requests from the React dev server (`http://localhost:5173`) to the FastAPI backend (`http://localhost:8000`).