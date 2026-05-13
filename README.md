# Node.js Backend Projects

A collection of backend mini-projects built while learning
server-side development with Node.js and Express.js.

## 🗂️ Projects Included

| Project | Description |
|---|---|
| Authentication & Authorization | User login, register, JWT based auth, role based access |
| File Upload | Image/file upload using Cloudinary |
| Email System | OTP sending, email templates using Nodemailer |
| Todo App | Basic CRUD operations |
| Blogging App | Create, read, update, delete blogs with auth |
| Quiz App | Quiz creation and attempt system |

## 🛠️ Tech Stack

- **Runtime** — Node.js
- **Framework** — Express.js
- **Database** — MongoDB + Mongoose
- **Authentication** — JWT (JSON Web Token)
- **Password Hashing** — Bcrypt
- **File Upload** — Cloudinary
- **Email Service** — Nodemailer
- **Cookie Handling** — Cookie-Parser
- **API Testing** — Postman
- **DB GUI** — MongoDB Compass

## 📁 Folder Structure

\```
nodejs-backend-projects/
  ├── authentication-authorization/
  ├── file-upload/
  ├── email-otp/
  ├── todo-app/
  ├── blog-app/
  └── quiz-app/
\```

## ⚙️ How to Run Any Project Locally

1. Clone the repo
\```bash
git clone https://github.com/your-username/nodejs-backend-projects.git
\```

2. Go into any project folder
\```bash
cd todo-app
\```

3. Install dependencies
\```bash
npm install
\```

4. Create a \`.env\` file and add your variables
\```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
EMAIL=your_email
EMAIL_PASSWORD=your_password
\```

5. Start the server
\```bash
npm start
\```

## 📬 API Testing
All APIs are tested using **Postman**.
You can import the collection from each project folder if available.

## 👨‍💻 Author
[GitHub Profile](https://github.com/dev0302)
