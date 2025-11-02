import express from "express";
const app = express();
const port = 3000;

app.get("/",(req,res) => {
    res.send("<h1>Hello World</h1>");
});

app.get("/bro",(req,res) => {
    res.send("<h1>Hello Bro, this is new World</h1>");
});

app.listen(port,() => {
    console.log(`server running on port ${port}`);
});