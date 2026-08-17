require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const { log } = require("console");
const Registration = require("./models/registration");
const ejs = require("ejs");
const ejsMate = require("ejs-mate");
const greenhouseService = require("./services/greenhouseServices.js");
const User = require("./models/user.js");
const Greenhouse_Token_API = require("./models/greenhouse_token.js");


app.use(express.json()); //json data parse from client side to server side
app.use(express.urlencoded({ extended: true })); //form data read

// app.set("views", __dirname("public"));
app.engine("ejs", ejsMate);
app.set("view engine", "ejs"); //view of set to ejs
app.set("views",path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "/public")));

main()
.then(res  =>console.log("mongodb connect"))
.catch(err => console.log("error", err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/hirenix");
}

app.get("/", (req, res) =>{
    let job = [];
   res.render("home.ejs", {
    jobs : job
   });
})

app.post("/home", async(req, res) =>{
    try{
        const{position, company} = req.body;
    
        const greenhouse_company_name = 
            await Greenhouse_Token_API.findOne({});
        

        let boardTokens =
            greenhouse_company_name.company_boardToken;



        for (let boardToken of boardTokens) {

        if (company.toLowerCase() === boardToken.toLowerCase()) {

            try {

                const jobs =
                    await greenhouseService.getJobs(boardToken);

                const searchPosition =
                    position.toLowerCase().trim();

                const keywords =
                    searchPosition.split(/\s+/);

                const matchedJobs = jobs.filter(job => {

                    const title =
                        job.title.toLowerCase();

                    return keywords.every(keyword =>
                        title.includes(keyword)
                    );
                });

                return res.status(200).render("home.ejs", {
                    jobs: matchedJobs
                });

            } catch (error) {

                console.error(error.message);

                return res.status(500).json({
                    success: false,
                    message: "Unable to fetch jobs"
                });
            }
        }
     }   
    }
    catch(error) {
        return res.status(404).json({
            success : false,
            message : "something wrong"
        })
    }

    return res.redirect("/");
})


app.get("/users/registration", (req, res) =>{ //:id
    res.render("registration");
});

app.post("/users/registration", async (req, res) => {

    let { company, position, jobtype, experience } = req.body;

    let registration = new Registration({
        company,
        position,
        jobtype,
        experience
    });

    await registration.save();

    // let greenhouse_company_name =
    //     await Greenhouse_Token_API.findOne({}); //{[]}

    // let boardTokens =
    //     greenhouse_company_name.company_boardToken; //[]

    // for (let boardToken of boardTokens) {

    //     if (company.toLowerCase() === boardToken.toLowerCase()) {

    //         try {

    //             const jobs =
    //                 await greenhouseService.getJobs(boardToken);

    //             const searchPosition =
    //                 position.toLowerCase().trim();

    //             const keywords =
    //                 searchPosition.split(/\s+/);

    //             const matchedJobs = jobs.filter(job => {

    //                 const title =
    //                     job.title.toLowerCase();

    //                 return keywords.every(keyword =>
    //                     title.includes(keyword)
    //                 );
    //             });

    //             return res.status(200).render("jobs.ejs", {
    //                 jobs: matchedJobs
    //             });

    //         } catch (error) {

    //             console.error(error.message);

    //             return res.status(500).json({
    //                 success: false,
    //                 message: "Unable to fetch jobs"
    //             });
    //         }
    //     }
    // }

    return res.redirect("/users/registration");
});

app.get("/users/applied", async (req, res) =>{
    const next_company = await Registration.find({ });
    console.log(next_company);
    res.render("applied.ejs", {
        details : next_company
    });
});

//greenhouse api implementation
app.get("/:boardToken/jobs", async (req, res) => {
    try {
        const { boardToken } = req.params;
        const jobs = await greenhouseService.getJobs(boardToken);
        // console.log(jobs);
        res.status(200).render("jobs.ejs", {jobs});
    }
    catch (error) {
        console.error(error.message);
        res.status(500).json({
            success: false,
            message: "Failed to fetch Greenhouse jobs"
        });
    }
});

//Login
app.get("/login", (req, res) =>{
    res.render("login.ejs");
});

app.post("/login", async(req, res) =>{
    let{name, email, contact_no, gender} = req.body;
    let userData = new User({
        name,
        email, 
        contact_no,
        gender
    });

    await userData.save();
    res.redirect("/");
});





























app.listen(7369, () =>{
    console.log("server is start :)");
})