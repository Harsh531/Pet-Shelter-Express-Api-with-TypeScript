# Pet Shelter API

A small Express + TypeScript REST API for managing pet records in a shelter.

## Features

- Strongly typed data models with TypeScript
- REST endpoints for listing pets and fetching a pet by ID
- Query-based filtering by species, adoption status, and age range
- Custom middleware for authentication and ID validation
- JSON responses for success and common error cases

## Tech Stack

- Node.js
- Express.js
- TypeScript
- CORS

## Project Structure

```text
src/
├── controllers/
│   └── pets.controllers.ts
├── data/
│   └── pets.ts
├── middleware/
│   └── pets.middleware.ts
├── routes/
│   └── pets.routes.ts
└── index.ts
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install dependencies

```bash
npm install
```

### Run the app

```bash
npm run dev
```

The server will start on port 8000.

## Available Scripts

```bash
npm run build
npm run dev
npm start
```

## API Endpoints

### GET /pets

Returns all pets. Supports optional query parameters:

- `species`
- `adopted=true|false`
- `minAge`
- `maxAge`

Example:

```bash
GET /pets?species=Cat&adopted=false&minAge=2&maxAge=5
```

### GET /pets/:id

Returns a single pet by ID.

This route also uses middleware that requires the query parameter `password=please`.

Example:

```bash
GET /pets/1?password=please
```

## Middleware

- `pleaseAuth`: checks for the `password=please` query value
- `validateNumericId`: ensures the route parameter is numeric

## Notes

This project is a simple example of building a typed backend with Express and TypeScript.