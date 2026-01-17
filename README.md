 1. Backend Setup
Navigate to the `backend` directory:
```bash
cd backend
npm install
Сreate a .env file in the backend folder:
DATABASE_URL="file:./dev.db" - inside .env
npx prisma generate
npx prisma db push
npm run start:dev
Backend runs on: http://localhost:3001

2. Frontend Setup
Open a new terminal window and navigate to the frontend directory:
cd frontend
npm install
npm run dev
Frontend runs on: http://localhost:3000
