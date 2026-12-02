var express = require('express');
var router = express.Router();
var Gnome = require('../models/gnome').Gnome;

/* GET gnomes base route. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор для маршрутов, начинающихся с gnomes');
});

/* Страница героя */
router.get('/:nick', async function(req, res, next) {
  var gnomes = await Gnome.find({ nick: req.params.nick });
  console.log(gnomes);
  if (!gnomes.length) {
    return next(new Error('Нет такого персонажа в проекте Gnome'));
  }
  var gnome = gnomes[0];
  res.render('gnome', {
    title: gnome.title,
    picture: gnome.avatar,
    desc: gnome.desc,
    counter: req.session.counter
  });
});

module.exports = router;