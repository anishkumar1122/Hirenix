const axios = require("axios");

async function getJobs(boardToken) {
    try{
        const url = `https://boards-api.greenhouse.io/v1/boards/${boardToken}/jobs?content=true`;
        // console.log("URL", url);

        const response = await axios.get(url);
        return response.data.jobs;
    }
    catch(error) {
        console.error("GrreenHouse api error",error.message);
        
        if(error.response) {
            console.log("error status", error.response.status);
            console.log("error data", error.response.data);
        }
        throw error;
    }
}

module.exports = {getJobs};