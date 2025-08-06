# API Endpoints Documentation

## User Registration and Authentication

### Register a New User

- **URL:** `/api/register`
- **Method:** `POST`
- **Auth required:** No
- **Request Body:**
  ```json
  {
    "username": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Responses:**
  - `201 Created`: User registered successfully
  - `400 Bad Request`: Invalid input
  - `409 Conflict`: User already exists

### User Login

- **URL:** `/api/login`
- **Method:** `POST`
- **Auth required:** No
- **Request Body:**
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Responses:**
  - `200 OK`: Login successful
  - `401 Unauthorized`: Invalid credentials

## Thread Management

### Retrieve All Threads

- **URL:** `/api/threads`
- **Method:** `GET`
- **Auth required:** Yes
- **Responses:**
  - `200 OK`: Returns a list of threads
  - `500 Internal Server Error`: Server error

### Create a New Thread

- **URL:** `/api/threads`
- **Method:** `POST`
- **Auth required:** Yes
- **Request Body:**
  ```json
  {
    "title": "string"
  }
  ```
- **Responses:**
  - `201 Created`: Thread created successfully
  - `400 Bad Request`: Invalid input

## Post Management

### Retrieve Posts for a Thread

- **URL:** `/api/threads/{id}/posts`
- **Method:** `GET`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: Thread ID (integer)
- **Responses:**
  - `200 OK`: Returns a list of posts
  - `404 Not Found`: Thread not found

### Create a Post in a Thread

- **URL:** `/api/threads/{id}/posts`
- **Method:** `POST`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: Thread ID (integer)
- **Request Body:**
  ```json
  {
    "title": "string",
    "description": "string"
  }
  ```
- **Responses:**
  - `201 Created`: Post created successfully
  - `400 Bad Request`: Invalid input

## Commenting System

### Retrieve Comments for a Post

- **URL:** `/api/posts/{id}/comments`
- **Method:** `GET`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: Post ID (integer)
- **Responses:**
  - `200 OK`: Returns a list of comments
  - `404 Not Found`: Post not found

### Create a Comment on a Post

- **URL:** `/api/posts/{id}/comments`
- **Method:** `POST`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: Post ID (integer)
- **Request Body:**
  ```json
  {
    "content": "string"
  }
  ```
- **Responses:**
  - `201 Created`: Comment created successfully
  - `400 Bad Request`: Invalid input

## Voting System

### Vote on a Post

- **URL:** `/api/posts/{id}/vote`
- **Method:** `POST`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: Post ID (integer)
- **Request Body:**
  ```json
  {
    "type": "upvote" | "downvote"
  }
  ```
- **Responses:**
  - `200 OK`: Vote recorded
  - `400 Bad Request`: Invalid input

### Vote on a Comment

- **URL:** `/api/comments/{id}/vote`
- **Method:** `POST`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: Comment ID (integer)
- **Request Body:**
  ```json
  {
    "type": "upvote" | "downvote"
  }
  ```
- **Responses:**
  - `200 OK`: Vote recorded
  - `400 Bad Request`: Invalid input

## Reporting System

### Report a Post

- **URL:** `/api/posts/{id}/report`
- **Method:** `POST`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: Post ID (integer)
- **Request Body:**
  ```json
  {
    "reason": "string"
  }
  ```
- **Responses:**
  - `200 OK`: Report submitted
  - `400 Bad Request`: Invalid input

### Report a Comment

- **URL:** `/api/comments/{id}/report`
- **Method:** `POST`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: Comment ID (integer)
- **Request Body:**
  ```json
  {
    "reason": "string"
  }
  ```
- **Responses:**
  - `200 OK`: Report submitted
  - `400 Bad Request`: Invalid input

## User Profiles

### Retrieve User Profile

- **URL:** `/api/user/{id}/profile`
- **Method:** `GET`
- **Auth required:** Yes
- **Path Parameters:**
  - `id`: User ID (integer)
- **Responses:**
  - `200 OK`: Returns user profile
  - `404 Not Found`: User not found