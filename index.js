const axios = require('axios');

module.exports = async (req, res) => {
    // JioTV සැබෑ URL එක සකස් කිරීම
    const targetUrl = "https://jiotvmblive.cdn.jio.com" + req.url;

    try {
        const response = await axios.get(targetUrl, {
            headers: {
                "User-Agent": "plaYtv/7.1.3 (Linux;Android 13) ygx/824.1 ExoPlayerLib/824.0",
                "Origin": "https://jiotv.com/",
                "Referer": "https://jiotv.com/",
                "Cookie": "hdnea=st=1774886946~exp=1774973346~acl=/*~hmac=016f183b76a779ab06875f8e1adcdb3e7bbe59a21ea1bb5e795867ce26e35390",
                "Accept": "*/*"
            },
            responseType: 'arraybuffer'
        });

        // CORS Headers (ප්ලේයර් එකේ Error එක නැති කරන්න)
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "*");
        
        const contentType = response.headers["content-type"];
        if (contentType) res.setHeader("Content-Type", contentType);

        res.status(response.status).send(response.data);
    } catch (error) {
        res.status(error.response ? error.response.status : 500).send(error.message);
    }
};
