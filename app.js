import puppeteer from "puppeteer";
import express from "express";


const htmlcode=`<!DOCTYPE html>
<!-- saved from url=(0111)file:///C:/Users/admin/AppData/Local/Temp/0156785d-e0c3-400a-9af6-bfb68d7df2e3_bianca.zip.2e3/bianca/index.html -->
<html lang="en"><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Bianca Nera - Email Template</title>
    <style type="text/css">
      body,
      table,
      td,
      a {
        -webkit-text-size-adjust: 100%;
        -ms-text-size-adjust: 100%;
      }
      table,
      td {
        mso-table-lspace: 0pt;
        mso-table-rspace: 0pt;
      }
      img {
        -ms-interpolation-mode: bicubic;
      }
      a[x-apple-data-detectors] {
        color: inherit !important;
        text-decoration: none !important;
        font-size: inherit !important;
        font-family: inherit !important;
        font-weight: inherit !important;
        line-height: inherit !important;
      }
      /* Placeholder styling for better visibility in email clients */
      .ExternalClass {
        width: 100%;
      }
      .ExternalClass,
      .ExternalClass p,
      .ExternalClass span,
      .ExternalClass font,
      .ExternalClass td,
      .ExternalClass div {
        line-height: 100%;
      }
    </style>
  </head>

  <body style="
      margin: 0;
      padding: 0;
      background-color: #10181e;
      font-family: Arial, sans-serif;
    ">
    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse; background-color: #10181e">
      <tbody><tr>
        <td align="center" style="padding: 0 10px">
          <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; border-collapse: collapse">
            <tbody><tr>
              <td align="center" style="padding: 0">
                <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse; background-color: #ffffff">
                  <tbody><tr>
                    <td style="
                        padding: 40px 30px 20px 30px;
                        color: #10181e;
                        font-size: 16px;
                        line-height: 24px;
                        text-align: left;
                      ">
                      <h1 style="
                          margin: 0 0 20px 0;
                          font-size: 28px;
                          line-height: 36px;
                          font-weight: bold;
                          color: #10181e;
                        ">
                        Welcome to
                      </h1>
                      <img src="file:///C:/Users/admin/AppData/Local/Temp/0156785d-e0c3-400a-9af6-bfb68d7df2e3_bianca.zip.2e3/bianca/logo.png" alt="">

                      <p style="margin: 0 0 15px 0">Dear [Name],</p>
                      <p style="margin: 0 0 15px 0">
                        We're excited to share our latest update with you. This
                        template maintains the minimalist elegance of our brand,
                        using a clean layout and high-contrast color scheme for
                        maximum readability.
                      </p>
                      <p style="margin: 0 0 25px 0">
                        The core content block is set against a **White**
                        background ("#FFFFFF"), while the overall email body is
                        **Black** ("#10181E").
                      </p>

                      <table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse">
                        <tbody><tr>
                          <td align="center" bgcolor="#10181E" style="border-radius: 4px; padding: 12px 25px">
                            <a href="file:///C:/Users/admin/AppData/Local/Temp/0156785d-e0c3-400a-9af6-bfb68d7df2e3_bianca.zip.2e3/bianca/[CTA_LINK]" target="_blank" style="
                                color: #ffffff;
                                text-decoration: none;
                                font-weight: bold;
                                font-size: 16px;
                                display: block;
                              ">
                              View Our Collection
                            </a>
                          </td>
                        </tr>
                      </tbody></table>

                      <p style="margin: 30px 0 0 0">
                        Thank you,<br>
                        The Bianca Nera Team
                      </p>
                    </td>
                  </tr>
                </tbody></table>
              </td>
            </tr>

            <tr>
              <td style="padding: 1px 0; background-color: #f5f5f6"></td>
            </tr>

            <tr>
              <td align="center" style="
                  padding: 20px 30px;
                  background-color: #f5f5f6;
                  color: #10181e;
                  font-size: 12px;
                  line-height: 18px;
                ">
                <p style="margin: 0 0 10px 0">
                  © 2025 Bianca Nera. All rights reserved.
                </p>
                <p style="margin: 0">
                  <a href="file:///C:/Users/admin/AppData/Local/Temp/0156785d-e0c3-400a-9af6-bfb68d7df2e3_bianca.zip.2e3/bianca/[UNSUBSCRIBE_LINK]" target="_blank" style="color: #10181e; text-decoration: underline">Unsubscribe</a>
                  |
                  <a href="file:///C:/Users/admin/AppData/Local/Temp/0156785d-e0c3-400a-9af6-bfb68d7df2e3_bianca.zip.2e3/bianca/[PRIVACY_LINK]" target="_blank" style="color: #10181e; text-decoration: underline">Privacy Policy</a>
                </p>
                <p style="margin: 10px 0 0 0">
                  123 Elegant St, City, State, 00000
                </p>
              </td>
            </tr>
          </tbody></table>
        </td>
      </tr>
    </tbody></table>
  

</body></html>
`


async function convertPdf(htmlContent,outputFile){
    try{
      
        const browser= await puppeteer.launch();
        const page= await browser.newPage();

        await page.setContent(htmlContent);

        //generate pdf
       await page.pdf({path:outputFile, format:'A4'});

       await browser.close();

       return 'PDF created successfully';
         
    }catch(error){
        throw new Error ("PDF generation faild",error);
    }
};

convertPdf(htmlcode,"test.pdf").then((val)=>{
    console.log(val);
}).catch((err)=>{
    console.log(err);
})