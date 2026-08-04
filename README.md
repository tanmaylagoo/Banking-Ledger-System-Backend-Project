# Banking Ledger System Backend

A production-inspired banking backend built with **Node.js**, **Express.js**, and **MongoDB**. This project simulates core banking operations such as user authentication, account management, secure money transfers, transaction processing, and ledger-based balance tracking.

The application follows a modular architecture and demonstrates how modern banking systems ensure consistency, security, and reliability through concepts like double-entry ledgers, idempotent transactions, JWT authentication, and audit-friendly transaction records.

---

## Features

### Authentication & Security
- User registration and login
- JWT-based authentication
- Secure password hashing using bcrypt
- Protected routes with authentication middleware
- Logout functionality with JWT token blacklisting
- HTTP-only cookie authentication

### Account Management
- Create bank accounts
- Fetch account information
- Account status validation
- Customer profile management

### Banking Transactions
- Transfer money between accounts
- Debit and credit transaction handling
- Pending transaction workflow
- Idempotency validation to prevent duplicate transactions
- Ledger-based balance calculation
- Complete transaction history

### Ledger System
- Double-entry ledger implementation
- Immutable transaction records
- Aggregation pipeline for balance calculation
- Accurate audit trail of every financial operation

### Notifications
- Welcome email after registration
- Email notifications for transactions
- Nodemailer integration

### Database
- MongoDB Atlas integration
- Mongoose schemas and models
- Optimized document relationships

---

## Tech Stack

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JSON Web Tokens (JWT)
- bcrypt
- cookie-parser

### Email
- Nodemailer

### Development Tools
- dotenv
- Postman

---

## Project Structure

```
banking-ledger-system/
│
├── config/
│   ├── db.js
│   └── ...
│
├── controllers/
│   ├── auth.controller.js
│   ├── account.controller.js
│   ├── transaction.controller.js
│   └── ...
│
├── middleware/
│   ├── auth.middleware.js
│   └── ...
│
├── models/
│   ├── User.js
│   ├── Account.js
│   ├── Transaction.js
│   ├── Ledger.js
│   └── BlacklistToken.js
│
├── routes/
│   ├── auth.routes.js
│   ├── account.routes.js
│   └── transaction.routes.js
│
├── utils/
│
├── .env
├── app.js
├── server.js
└── package.json
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/banking-ledger-system.git

cd banking-ledger-system
```

### Install dependencies

```bash
npm install
```

### Create environment variables

Create a `.env` file in the project root.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email

EMAIL_PASS=your_email_password
```

### Run the application

```bash
npm run dev
```

or

```bash
npm start
```

---

## API Overview

### Authentication

- Register User
- Login User
- Logout User

### Accounts

- Create Account
- Get Account Details
- Check Account Status

### Transactions

- Create Transaction
- Validate Idempotency
- Fetch Account Balance
- View Transaction History

---

## Banking Workflow

1. User registers and logs in.
2. A bank account is created.
3. User initiates a money transfer.
4. The request is validated for idempotency.
5. Transaction is created in a pending state.
6. Debit and credit ledger entries are generated.
7. Balance is derived from ledger records.
8. Email notifications are sent after successful processing.

---

## Security Features

- Password hashing with bcrypt
- JWT authentication
- Protected API routes
- Cookie-based authentication
- Blacklisted JWT tokens after logout
- Idempotent transaction handling
- Ledger-based balance computation
- Environment variable configuration

---

## Learning Outcomes

This project demonstrates practical implementation of:

- REST API development
- Authentication and authorization
- Banking transaction workflows
- Ledger-based accounting
- MongoDB data modeling
- Mongoose relationships
- Aggregation pipelines
- Email service integration
- Backend architecture and modular design
- Secure application development

---

## Future Improvements

- Refresh token authentication
- Role-based access control (RBAC)
- Transaction reversal support
- Admin dashboard
- Rate limiting
- Redis caching
- Unit and integration testing
- Docker deployment
- CI/CD pipeline
- API documentation with Swagger

---

## License

This project is intended for educational and portfolio purposes.
