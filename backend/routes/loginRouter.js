import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';

const router = Router();

// const validations = [
//   body('email')
//     .trim()
//     .withMessage("Please provid a valid email"),
//   body("password")
//     .trim()
//     .isLength({ min: 6})
//     .withMessage("Password must be at least 6 characters"),
// ];

router.post('/', async (req, res) => {
  
  // Validate input
  // const errors = validationResult(req);
  // if(!errors.isEmpty()) {
  //   return res.status(400).json({ errors: errors.array() });
  // }

  const { email, password } = req.body;

  // Find user
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if(!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  //Ensure admin
  if(user.role !== "ADMIN") {
    return res.status(403).json({ message: "Access denied" });
  }

  // Check password
  const isMatch = await bcrypt.compare(password, user.password);
  if(!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Generate JWT
  const token = jwt.sign(
    {userId: user.id, role: user.role},
    "SECRETKEY",
    { expiresIn: "1h" }
  );

  res.json({ token });
});

export default router;