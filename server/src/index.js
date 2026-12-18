const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const app = require('./app');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`TaskFlow API listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error(`Unable to start TaskFlow API: ${error.message}`);
    process.exitCode = 1;
  });