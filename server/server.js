const dotenv = require('dotenv');
const app = require('./app');  // Your Express app
dotenv.config();  // This loads the environment variables from the .env file

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
