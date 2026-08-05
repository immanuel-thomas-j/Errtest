// user_service_buggy.js - User Authentication Service

const express = require('express');
const app = express();
app.use(express.json());

/**
 * User Profile Processing Function
 * Line 14 contains an unhandled null pointer when 'user' object is missing email property.
 */
function formatUserProfile(user) {
  console.log("Formatting user profile...");

  // ⚠️ BUG HERE: Direct property access on user.profile without checking if profile exists!
  // Throws TypeError: Cannot read property 'email' of undefined at formatUserProfile (user_service_buggy.js:14:26)
  if (!user || !user.profile) {
    throw new Error("Invalid payload: user.profile object is required");
  }
  const email = user.profile.email;
  const role = user.profile.role || 'guest';

  return {
    status: 'success',
    email: email.toLowerCase(),
    role: role,
    formattedAt: new Date().toISOString()
  };
}

app.post('/api/user/profile', (req, res) => {
  try {
    const profile = formatUserProfile(req.body.user);
    res.json(profile);
  } catch (error) {
    console.error("User Service Error:", error.message);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

module.exports = { formatUserProfile };
