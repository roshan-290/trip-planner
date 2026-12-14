import express  from 'express';
import { connect } from 'mongoose';
import connectDB from './config/database.js';
import HANDLERS from './handlers/index.js';
import {authMiddleware} from './middlewares/auth.js';
import { errorMiddleware } from './middlewares/error.js';
import cors from 'cors';

const app = express();
const port = 3000;

connectDB();

app.use(express.json());

app.use(cors({
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
  allowedHeaders: [ "Content-Type", "Authorization"],
}))

app.use(authMiddleware);
app.use(errorMiddleware);
app.use("/", HANDLERS );

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});