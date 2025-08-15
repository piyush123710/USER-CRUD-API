// const express = require('express');
// const router = express.Router();
// const User = require('../models/User');

// // post all user
// router.post('/', async (req, res) => {
//   try {
//     console.log('Incoming body:', req.body);  // debug line
//     const { name, age, password, otp } = req.body;
//     const user = new User({ name, age, password, otp });
//     await user.save();
//     res.status(201).json(user);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // Get All Users
// router.get('/', async (req, res) => {
//   try {
//     const users = await User.find();
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Get One User by ID
// router.get('/:id', async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     if (!user) return res.status(404).json({ error: 'User not found' });
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Update User
// router.put('/:id', async (req, res) => {
//   try {
//     const { name, age, password, otp } = req.body;
//     const updatedUser = await User.findByIdAndUpdate(
//       req.params.id,
//       { name, age, password, otp },
//       { new: true }
//     );
//     if (!updatedUser) return res.status(404).json({ error: 'User not found' });
//     res.json(updatedUser);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // Delete User
// router.delete('/:id', async (req, res) => {
//   try {
//     const deletedUser = await User.findByIdAndDelete(req.params.id);
//     if (!deletedUser) return res.status(404).json({ error: 'User not found' });
//     res.json({ message: 'User deleted successfully' });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
