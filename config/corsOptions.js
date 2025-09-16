const allowedOrigins = require('./allowedOrigins');

const corsOptions = {
  origin: (origin, callback) => {
    if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
      callback(null, true); // allow request
    } else {
      callback(new Error('Not allowed by CORS')); // throw error
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // note: "methods" not "method"
  credentials: true,
  optionsSuccessStatus: 200
};

module.exports = corsOptions;