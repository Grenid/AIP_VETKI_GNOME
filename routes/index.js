var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Мастерская Гнома' });
});

/* Страница Гнома */
router.get('/gnome', function(req, res, next) {
  res.send('<h1>Страница Гнома</h1>');
});

/* Страница Толстячка */
router.get('/fat', function(req, res, next) {
  res.send('<h1>Страница Толстячка</h1>');
});

/* Страница Жабы */
router.get('/frog', function(req, res, next) {
  res.send('<h1>Страница Жабы</h1>');
});

module.exports = router;