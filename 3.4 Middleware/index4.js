import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = 3000;
var bandnameis="";

app.use(bodyParser.urlencoded({extended:true}));



function detailslog(req,res,next) {
  console.log(req.body);
  bandnameis = req.body["street"] + req.body["pet"];
  next();
}

app.use(detailslog);

app.get("/",(req,res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit",(req,res) => {
  console.log(req.body);
  res.send("<h1> Band name is </h1> <br>"+ bandnameis);
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
