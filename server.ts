import express = require('express');;
import dotenv = require('dotenv');
import cors = require('cors');
import connectDB = require('./config/Db.config');
import router = require('./routes/userFeedbackRoutes');

dotenv.config();

const app = express();
//express middleware | common for all routes
app.use(express.json());
const PORT = process.env.PORT || 3000;
app.use(cors({
  origin: '*',
  methods: ['GET','HEAD','PUT','PATCH','POST','DELETE'],
  preflightContinue: false,
  optionsSuccessStatus: 204
}));

// database connection
connectDB();
// parent routes
app.use('/v1/api', router);


app.get('/', (req, res) => {
  res.send("user-feedback apis working fine !");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});







