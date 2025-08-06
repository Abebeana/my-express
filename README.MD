# Express.js API Project

A well-structured Express.js API template following MVC architecture.

## Project Structure

```
📁 src
│ ├── 📁 config # Configuration files (e.g., database, environment variables)
│ ├── 📁 controllers # Business logic (handles requests/responses)
│ ├── 📁 models # Database models & schemas
│ ├── 📁 routes # API route definitions
│ ├── 📁 middlewares # Custom middleware (authentication, logging, error handling)
│ ├── 📁 services # Business logic or external API interactions
│ ├── 📁 utils # Helper functions and utilities
│ ├── app.js # Express app setup
│ └── server.js # Server initialization
├── .env # Environment variables
├── .gitignore # Files to ignore in version control
├── package.json # Dependencies and scripts
└── README.md # Project documentation
```



## Detailed Structure Explanation

### 1. Configuration (`/config`)
- Database connections
- Environment-specific settings
- Third-party API configurations
- Example: `database.js`, `config.js`

### 2. Controllers (`/controllers`)
- Handle business logic
- Process requests and return responses
- Should be lean (delegate complex logic to services)
- Example: `userController.js`, `authController.js`

### 3. Models (`/models`)
- Database schemas and models
- Data validation rules
- Database interactions
- Example: `User.js`, `Product.js`

### 4. Routes (`/routes`)
- API endpoint definitions
- Route middleware
- Example: `userRoutes.js`, `authRoutes.js`

### 5. Middlewares (`/middlewares`)
- Authentication
- Request validation
- Error handling
- Logging
- Example: `authMiddleware.js`, `errorHandler.js`

### 6. Services (`/services`)
- Complex business logic
- External API calls
- Database operations
- Example: `userService.js`, `emailService.js`

### 7. Utilities (`/utils`)
- Helper functions
- Constants
- Custom utilities
- Example: `logger.js`, `apiResponse.js`

### 8. Core Files
- `app.js`: Express application setup (middleware, routes)
- `server.js`: Server initialization (port listening)
- `.env`: Environment variables
- `.gitignore`: Files to exclude from version control

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Create `.env` file based on `.env.example`
4. Start development server: `npm run dev`

## Script Recommendations (for package.json)

```json
"scripts": {
  "start": "node src/server.js",
  "dev": "nodemon src/server.js",
  "test": "jest",
  "lint": "eslint .",
  "format": "prettier --write ."
}