const axios = require("axios");

async function searchJobs(keyword, location) {
    const url = `https://jooble.org/api/${process.env.JOOBLE_API_KEY}`;

    console.log("URL" , url);
    const response = await axios.post(url, {
        keywords : keyword,
        location : location,
    });

    // console.log(response.data);
    return response.data; // [ ]
}

module.exports = { searchJobs };