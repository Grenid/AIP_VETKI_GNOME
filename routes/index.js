var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Мастерская Гнома' });
});

/* Страница Гнома */
router.get('/gnome', function(req, res, next) {
  res.render('gnome', {
    title: 'Гном',
    picture: '/images/gnome.png',
    desc: 'Неутомимый лесной житель в остроконечном красном колпаке и зелёной тунике. Любит бродить по лесным тропам и собирать редкие находки.'
  });
});

/* Страница Толстячка */
router.get('/fat', function(req, res, next) {
  res.render('gnome', {
    title: 'Толстячок',
    picture: '/images/fat.png',
    desc: 'Крепкий и темпераментный гном в сером комбинезоне с молотом. Всегда готов взяться за дело с размахом и не пропустит ни одного плотного ужина.'
  });
});

/* Страница Жабы */
router.get('/frog', function(req, res, next) {
  res.render('gnome', {
    title: 'Жаба',
    picture: '/images/frog.png',
    desc: 'Невозмутимый лесной спутник с выразительным взглядом. Хранит спокойствие у воды и костра, пока вокруг кипят приключения.'
  });
});

module.exports = router;