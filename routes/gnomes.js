var express = require('express');
var router = express.Router();
var Gnome = require('../models/gnome').Gnome;
var checkAuth = require('../middlewares/checkAuth');

/* Gnome detail page. */
router.get('/:nick', checkAuth, async function(req, res, next) {
  var gnomes = await Gnome.find({ nick: req.params.nick });
  if (!gnomes.length) {
    return next(new Error('Нет такого персонажа'));
  }
  var gnome = gnomes[0];
  res.render('gnome', {
    title: gnome.title,
    picture: gnome.avatar,
    desc: gnome.desc
  });
});

module.exports = router;