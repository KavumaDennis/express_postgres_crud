import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db.js';

import userRoutes from './routes/userRoutes.js';
import errorHandling from './middlewares/errorHAndler.js';
import { createUserTable } from './data/createUserTable.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

//Middlewares 
app.use(express.json());
app.use(cors());

//Routes
app.use("/api", userRoutes);

//Error Handling Middleware
app.use(errorHandling)

//Create user table on server start
createUserTable();


//Testing POSTGRES  connection
app.get("/", async (req, res) => {
    console.log("Start")
    const result = await pool.query("SELECT current_database()")
    console.log("End")
    res.send(`The databse name is : ${result.rows[0].current_database}`);

})
//Serve running
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})