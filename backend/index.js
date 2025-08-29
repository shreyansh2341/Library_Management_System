const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const fileUpload = require('express-fileupload');
const cors = require('cors');
const cloudinary = require('cloudinary').v2;


dotenv.config();


const userRouter = require('./routes/userrouter');
const bookRouter = require('./routes/book.routes');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: '/tmp/',
}));


cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});


app.use('/api/user', userRouter);
app.use('/api/books', bookRouter);


const DB_URI = process.env.DB_URI;
mongoose.connect(DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(' Connected to MongoDB successfully'))
.catch((error) => {
  console.error(' Error connecting to MongoDB:', error.message);
  process.exit(1); 
});


const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(` Backend server is running at http://localhost:${port}`);
});
