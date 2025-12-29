import express from 'express';
import puppeteer from 'puppeteer';

const app=express();
app.set("view engine","ejs");
app.get("/",(req,res)=>{
    res.render("invoice1.ejs");
})

app.post("/pdf1",async(req,res)=>{
    const {html1}=req.body;

    const browser=await puppeteer.launch();
    const page=await browser.newPage();
     await page.setContent(html1);

     const pdfbuffer=page.pdf({format:A4});
     await browser.close();

    res.set({'content-type':"application/pdf"});

    res.send(pdfbuffer);

})

const PORT=8080;

app.listen(PORT,(req,res)=>{
    console.log(`server run on ${PORT}`);
})