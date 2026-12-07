const { Router } = require('express');
const router = Router();
const Url = require('../models/url.js');
const { nanoid } = require('nanoid');

router.post('/shorturl', async (req, res) => {
    try {
        const { originalurl } = req.body;
        if (!originalurl) {
            return res.status(400).json({ message: 'URL is required' });
        }
        try {
            new URL(originalurl);
        } catch (error) {
            return res.status(400).json({ message: 'Invalid URL' });
        }

        let shortID;
        let exists = true;
        while (exists) {
            shortID = nanoid(7);
            exists = await Url.findOne({ shortID });
            // if already has the ID it will become true and the loop will generate a new id again
        }

        const newUrl = await Url.create({ shortID, originalurl });
        return res.status(200).json({
            message: 'Stored in the DB',
            url: newUrl,
            shortUrl: `${process.env.BASE_URL}/${newUrl.shortID}`
        });
    } catch (err) {
        return res.status(500).json({ message: 'Server side error', error: err.message });
    }
});

router.get('/:shortId', async (req, res) => {
    try {
        const { shortId } = req.params;
        const url = await Url.findOne({ shortID: shortId });
        if (!url) {
            return res.status(404).json({ message: 'URL not found' });
        }
        url.clicks += 1;
        await url.save();
        return res.redirect(url.originalurl);
    } catch (error) {
        return res.status(500).json({ message: 'Server side error', error: error.message });
    }
});

module.exports = router;