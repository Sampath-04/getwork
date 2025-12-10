const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const getCookieOptions = require('../utils/cookieOptions');
const validator = require('validator');

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Additional validation
    if (!validator.isEmail(email)) {
      res.status(400);
      throw new Error('Invalid email format');
    }

    if (password.length < 6) {
      res.status(400);
      throw new Error('Password must be at least 6 characters');
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error('User already exists');
    }

    const user = await User.create({ name, email, password });

    if (user) {
      const token = generateToken(user._id);
      
      // Set token in httpOnly cookie
      res.cookie('token', token, getCookieOptions());

      res.status(201).json({
        user: {
          _id: user._id,
          name: user.name,
          email: user.email
        },
        token // Also send in response for localStorage option
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Additional validation
    if (!validator.isEmail(email)) {
      res.status(400);
      throw new Error('Invalid email format');
    }

    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user._id);
      
      // Set token in httpOnly cookie
      res.cookie('token', token, getCookieOptions());

      res.json({
        user: {
          _id: user._id,
          name: user.name,
          email: user.email
        },
        token // Also send in response for localStorage option
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password');
    }
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    // Clear the token cookie
    res.cookie('token', '', {
      httpOnly: true,
      expires: new Date(0),
    });
    
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getProfile, logout };

