const express = require('express');
const app = express();
app.use(express.json())
const port = process.env.PORT || 3080;
module.exports = { port };

const configurDB = require('./config/db')
configurDB()

const Url = require('./app/models/url-model')
const urlCltr = require('./app/controllers/url-controller')

app.get('/', urlCltr.list)
app.post('/shorten', urlCltr.create);
app.get('/:shortCode', urlCltr.list)


app.listen(port, () => {
  console.log('Server is running on port', port);
});
