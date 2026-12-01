# ram-weather-optimizer-pro-max-plus-alt-11
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python: 3.9+](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/downloads/)
[![React: 18+](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)

## Executive Overview
ram-weather-optimizer-pro-max-plus-alt-11 is a cutting-edge, open-source project designed to optimize Windows 11's built-in Weather app RAM usage. The project leverages a FastAPI backend, a React frontend, and real-time metrics to provide an interactive dashboard for monitoring and optimizing RAM usage.

## Feature Breakdown
* FastAPI backend for handling API requests and managing in-memory data store
* React frontend for providing an interactive dashboard and real-time metrics
* Real-time metrics and interactive dashboards for monitoring RAM usage
* Support for Windows 11's built-in Weather app

## API Contract Summary
The FastAPI backend exposes the following API endpoints:
* `POST /data`: Submit data to the in-memory data store
* `GET /data`: Retrieve data from the in-memory data store
* `POST /reset`: Reset the in-memory data store

## End-to-End System Architecture Flow Diagram
```mermaid
graph LR
    A[User] -->|Interact with Weather app| B[Windows 11 Weather app]
    B -->|Request data| C[FastAPI Backend]
    C -->|Process request| D[In-memory data store]
    D -->|Return data| C
    C -->|Return data| B
    B -->|Display data| A
    A -->|Submit data| C
    C -->|Process submission| D
    D -->|Update data| C
    C -->|Return updated data| B
    B -->|Display updated data| A
    C -->|Reset data store| D
    D -->|Reset data| C
```

## Running the Project
### Backend
1. Install required packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`

### Frontend
1. Navigate to the frontend directory: `cd frontend`
2. Install required packages: `npm install`
3. Start the frontend: `npm run dev`

### CORS
CORS (Cross-Origin Resource Sharing) allows the React frontend to communicate with the FastAPI backend, even though they are running on different ports. This is achieved by configuring the FastAPI backend to allow requests from the React frontend's origin (http://localhost:5173).

## Step-by-Step Commands
1. Install backend packages: `pip install -r requirements.txt`
2. Start the backend: `uvicorn backend.app:app --reload --port 8000`
3. Navigate to the frontend directory: `cd frontend`
4. Install frontend packages: `npm install`
5. Start the frontend: `npm run dev`
6. Open a web browser and navigate to http://localhost:5173 to access the React frontend

Note: Make sure to start the backend before starting the frontend, as the frontend relies on the backend to function correctly.