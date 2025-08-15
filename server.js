// const express = require('express');
// const mongoose = require('mongoose');
// const userRoutes = require('./routes/userRoutes');

// const app = express();

// app.use(express.json());

// mongoose.connect('mongodb://localhost:27017/userdb', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// }).then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log("DB Error: ", err));


// app.use('/api/users', userRoutes);

// app.post('/api/users', (req, res) => {
//   console.log('Incoming body:', req.body);
//   const { name } = req.body;

//   if (!name) {
//     return res.status(400).json({ error: 'Missing name in request body' });
//   }

//   res.json({ message: `Hello, ${name}` });
// });

// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });


const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
require('dotenv').config();

const app = express();
connectDB();

app.use(express.json());
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
