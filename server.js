import express from 'express';
import puppeteer from "puppeteer";

const app = express();

app.use(express.json({limit:'10mb'}));
app.use(express.urlencoded({extended:true}));
app.set("view engine", "ejs");



app.get('/', (req, res) => {
  res.render("invoice.ejs");
});


app.post('/pdf', async(req, res) => {
try{
    const {html}=req.body;
    // console.log(req);
    // console.log(html);
    if(!html){
        return res.status(400).send("html content is required");
    }
     
     const browser= await puppeteer.launch();
        const page= await browser.newPage();
        await page.setContent(html,{ waitUntil: 'networkidle0' });

        const pdfBuffer=await page.pdf({format:"A4"});

        await browser.close();
        res.set({'content-type':'application/pdf'}

        );

        res.send(pdfBuffer);


}catch(error){
    console.log(error);
    res.status(500).send('failed to generate pdf');
}
});

app.listen(8080, () => {
  console.log('Server running on port 8080');
});