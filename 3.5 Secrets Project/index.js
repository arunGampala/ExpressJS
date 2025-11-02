//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming
import bodyParser from "body-parser";
import express from "express";
import {dirname} from "path";
import { fileURLToPath} from "url";
const _dirname = dirname(fileURLToPath(import.meta.url));

const app =express();
const port = 3000;
var check = false;
const passIs = "ILoveProgramming";

app.use(bodyParser.urlencoded({extended:true}));

function passwordCheck(req,res,next) 
{
    const password = req.body["password"];
    if(password===passIs)
    {
        check = true;
    }
    next();
}
app.use(passwordCheck);

app.get("/",(req,res) =>
{
    res.sendFile(_dirname + "/public/index.html");
});

app.post("/check",(req,res) =>
{
    console.log(req.body.password);
    if(check)
    {
        res.sendFile(_dirname + "/public/secret.html");
    }
    else{
        res.redirect("/");
    }
});

app.listen(port,(req,res) =>
{
    console.log("listening on port 3000");
});