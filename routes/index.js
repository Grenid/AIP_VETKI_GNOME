var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.counter = req.session.counter;
  res.render('index', {
    title: 'Мастерская Гнома',
    counter: req.session.counter
  });
});

module.exports = router;