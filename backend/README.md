<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Time Tracker API (Backend)

This is a RESTful API built with **NestJS** and **Prisma ORM** for managing work time entries.

## 🛠 Tech Stack
- **Framework:** NestJS
- **ORM:** Prisma
- **Database:** SQLite
- **Validation:** Class-validator & Class-transformer

## 📋 Features
- **Time Logging:** Users can create time entries for different projects.
- **Business Logic:** Prevents logging more than **24 hours** for a single calendar day.
- **History:** Fetch all logged entries sorted by date.

## 🚀 Getting Started

### 1. Install Dependencies
Navigate to the backend directory and run:
```bash
npm install
npx prisma generate
npx prisma db push
npm run start:dev

Server URL: http://localhost:3001