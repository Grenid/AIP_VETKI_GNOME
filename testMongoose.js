const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseGnome2026');

const Gnome = mongoose.model('Gnome', { name: String });

const littleGnome = new Gnome({ name: 'Шустрик' });
littleGnome.save().then(() => console.log('Лесной привет!'));