const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseGnome2026');

var schema = mongoose.Schema({ name: String });

schema.methods.forestCall = function () {
  console.log(this.name + ' подал голос из леса');
};

const Gnome = mongoose.model('Gnome', schema);

const littleGnome = new Gnome({ name: 'Шустрик' });
littleGnome.save().then(() => littleGnome.forestCall());