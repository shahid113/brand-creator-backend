const jwt = require('jsonwebtoken');

const authenticate = (allowedRoles = []) => {
  return (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // { id, role: 'brand' | 'creator' }

      if (allowedRoles.length > 0 && !allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ error: 'Access forbidden. Insufficient role.' });
      }

      next();
    } catch (err) {
      res.status(401).json({ error: 'Invalid or expired token.' });
    }
  };
};

module.exports = authenticate;