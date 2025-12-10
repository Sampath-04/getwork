// Cookie options for JWT token
const getCookieOptions = () => {
  return {
    httpOnly: true,  // Prevents XSS attacks by making cookie inaccessible to JavaScript
    secure: process.env.NODE_ENV === 'production',  // HTTPS only in production
    sameSite: 'strict',  // CSRF protection
    maxAge: 30 * 24 * 60 * 60 * 1000,  // 30 days
  };
};

module.exports = getCookieOptions;

