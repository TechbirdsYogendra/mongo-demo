# MongoDB Demo Application

This project demonstrates the use of **Node.js**, **Mongoose**, and **MongoDB** to perform database operations. Below is a summary of the key concepts and features implemented in this app.

## Features

### 1. Environment Variables
- **dotenv** is used to manage environment variables securely.
- The `.env` file contains sensitive information like `MONGO_URI`, `PORT`, and `API_KEY`.
- The `.gitignore` file ensures `.env` is not tracked by Git.

### 2. MongoDB Connection
- The app connects to a MongoDB database using **Mongoose**.
- Connection settings include `useNewUrlParser` and `useUnifiedTopology` for compatibility.

### 3. Mongoose Schema and Model
- A `User` schema is defined with fields like `name`, `email`, `address`, `mobile`, `age`, and `createdAt`.
- A `User` model is created from the schema to interact with the `users` collection.

### 4. CRUD Operations
#### Create
- A function `createUser` is implemented to add new users to the database.

#### Read
- Functions like `fetchUsers` and `fetchFilteredUsers` demonstrate how to retrieve data from the database.

### 5. Query Operators
#### Comparison Operators
- Examples include `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, and `$nin`.
- Example: Fetch users aged between 20 and 50.

#### Logical Operators
- Examples include `$and`, `$or`, `$not`, and `$nor`.
- Example: Fetch users with specific conditions like age and non-null fields.

#### Element and Regular Expression Operators
- Examples include `$exists`, `$type`, and `$regex`.
- Example: Fetch users whose names start with "A" (case-insensitive).

### 6. Sorting and Field Selection
- Sorting is demonstrated using `.sort()` with ascending and descending orders.
- Field selection is demonstrated using `.select()` to fetch specific fields.

## How to Run
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with the following content:
   ```
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/playground
   NODE_ENV=development
   API_KEY=your_secret_api_key
   ```
4. Start the application:
   ```bash
   node index.js
   ```

## Dependencies
- **dotenv**: For managing environment variables.
- **mongoose**: For MongoDB object modeling.

## Learnings
- How to connect to MongoDB using Mongoose.
- How to define schemas and models in Mongoose.
- How to perform CRUD operations.
- How to use query operators for filtering, sorting, and selecting data.
- How to manage environment variables securely.

## Notes
- Ensure MongoDB is running locally or provide a valid connection URI in the `.env` file.
- This app is for demonstration purposes and does not include advanced features like authentication or error handling.
