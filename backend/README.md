# SRMPS Backend

## Scripts
- `npm run dev` - start dev server with nodemon
- `npm start` - start in production

## Environment
Copy `.env.example` to `.env` and set values:
- `MONGODB_URI` - MongoDB Atlas connection string
- `MONGODB_DB` - database name (default `srmps`)
- `JWT_SECRET` - strong random string
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
- `CLIENT_ORIGIN` - frontend origin(s), comma-separated

## API
- `POST /api/auth/seed` - seed admin
- `POST /api/auth/login` - admin login
- `POST /api/students` - public student registration
- `GET /api/students` - admin list (auth)
- `PUT /api/students/:id` - admin update (auth)
- `DELETE /api/students/:id` - admin delete (auth)
- `POST /api/fees/order` - create Razorpay order
- `POST /api/fees/verify` - verify and mark paid
- `GET /api/fees/receipt/:id.pdf` - download receipt PDF
- `POST /api/results` - upload result (auth)
- `POST /api/results/view` - student view
- `GET /api/results/:id.pdf` - download result PDF
