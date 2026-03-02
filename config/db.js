const mongoose = require('mongoose')

async function configurDB() {
  try {
    await mongoose.connect('mongodb://localhost:27017/url-shorter')
    console.log('connected to DB');
  } catch (err) {
    console.log('error connecting to db', err.messege);
  }
}
module.exports = configurDB