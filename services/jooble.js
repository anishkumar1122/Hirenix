const axios = require("axios");

async function searchJobs(keyword, location) {
    const url = `https://jooble.org/api/${process.env.JOOBLE_API_KEY}`;
    console.log("URL", url);

    try{
        const response = await axios.post(url, {
            keywords: keyword,
            location: location,
            radius: 40,
            page: 1,
            ResultOnPage: 20
        });

        // console.log("STATUS", response.status);
        // console.log("DATA", response.data);
        return response.data;
    }
    catch(error) {
        console.log("Error Status", error.response?.status);
        console.log("Error data", error.response?.data);
        throw error;
    }
}

module.exports = { searchJobs };