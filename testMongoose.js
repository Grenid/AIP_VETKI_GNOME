const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseGnome2026');

var Gnome = require('./models/gnome.js').Gnome;

var gnome = new Gnome({
  title: 'Гном',
  nick: 'gnome'
});

gnome.save().then(() => console.log('Сохранено в модель Gnome'));