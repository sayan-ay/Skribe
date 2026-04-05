# Blog Project

A simple Express.js blog application using EJS templates, MongoDB, authentication, file uploads, and comments.

## Features

- Public blog feed with latest posts
- User registration with profile picture upload
- User login and session-based authentication
- Create, edit, and delete blog posts
- Comment on blog posts (authenticated users only)
- Profile page for users
- Email notification on successful signup using Nodemailer
- Bootstrap UI for responsive styling

## Tech Stack

- Node.js
- Express.js
- EJS
- MongoDB / Mongoose
- Bootstrap 5
- Multer for file uploads
- Express-session with connect-mongo for session storage
- Bcrypt for password hashing
- Nodemailer for signup email notifications

## Project Structure

- `app.js` - Express app entrypoint and route mounting
- `config/` - Database, Gmail, and Multer configuration
- `Controllers/` - Optional controller logic (if added)
- `Middlewares/` - Authentication and authorization middleware
- `Models/` - Mongoose schemas for User, Blog, and Comment
- `Routes/` - Route definitions for home, auth, blogs, comments, profile, and logout
- `views/` - EJS templates
- `public/uploads/` - Uploaded blog cover images and profile pictures

## Installation

1. Clone or download the repository

```bash
git clone https://github.com/sayan-ay/Skribe.git
cd Skribe
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the project root with the following values:

```env
PORT=2500
DB_URI=mongodb://localhost:27017/blog-app
GMAIL=your-email@gmail.com
GMAIL_APP_PASSWORD=your-email-password
```

4. Start the app

```bash
npm start
```

5. Open the app in your browser

```text
http://localhost:2500
```

## Notes

- The project uses `nodemon` for development via `npm start`.
- Uploaded images are stored in `public/uploads/`.
- The search bar is currently non-functional and may be used for a future feature.

## Useful Commands

- `npm start` - Launch the application with nodemon
- `npm test` - Placeholder test script
