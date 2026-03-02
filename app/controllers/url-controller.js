const Url = require('../models/url-model')
const urlCltr = {}
const { port } = require('../../index')
const { nanoid } = require('nanoid')


urlCltr.list = async(req, res)=>{
  res.send('server is working')
}
urlCltr.create = async(req, res)=>{
    const longUrl = req.body.longUrl;
    
      if (!longUrl) {
        return res.status(400).json({ error: 'longUrl is required' });
      }
    
      const pattern = /^(http:\/\/|https:\/\/)/i;
      if (!pattern.test(longUrl)) {
        return res.status(400).json({ error: 'URL must start with http or https' });
      }
    
      try {
        const exist = await Url.findOne({ longUrl });
        if (exist) {
          return res.json({shortUrl: `http://localhost:${port}/${exist.shortCode}` });
        }
    
        const shortCode = nanoid(6);
        const newUrl = new Url({ longUrl, shortCode });
        await newUrl.save();
    
        res.json({shortUrl:`http://localhost:${port}/${shortCode}`});
      } catch (err) {
        res.status(500).json({error: err.message});
      }
}
urlCltr.list = async(req, res)=>{
    const shortCode = req.params.shortCode;
      const shortCodeFound = await Url.findOne({ shortCode })
      if (!shortCodeFound) {
        return res.status(404).json({ error: 'Short URL not found' })
      }
    
      shortCodeFound.clickCount += 1;
      await shortCodeFound.save()
      res.redirect(shortCodeFound.longUrl)
}


module.exports = urlCltr;