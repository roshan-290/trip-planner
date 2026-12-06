import express  from 'express';
import { connect } from 'mongoose';
import connectDB from './config/database.js';
import HANDLERS from './handlers/index.js';

const app = express();
const port = 3000;

connectDB();

app.use(express.json());

app.use("/", HANDLERS );

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});