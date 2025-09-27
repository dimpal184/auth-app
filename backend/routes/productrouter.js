const express = require('express');
const ensureAuthentication = require("../middlewares/auth");

const router = express.Router();

router.get('/', ensureAuthentication, (req, res) => {
  res.status(200).json([
    {
      name: "mobile",
      price: 1000
    },
    {
      name: "tv",
      price: 14400
    }
  ]);
});

module.exports = router;
