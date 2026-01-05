import inquirer from "inquirer";
import qr from 'qr-image';
import fs from 'node:fs';
try {

    const answers = await inquirer.prompt([
        {
            type: "input",
            message: "Enter your URL",
            name: "URL",
            validate: (input) => {
                return input.startsWith("http") ? true :  "Please enter a valid URL starting with http/https";
            }
        }
    ]);
    
    const   url = answers.URL;
    const   qr_png = qr.image(url, { type: 'png' });
    const   stream = fs.createWriteStream("qr_image.png");
    
    qr_png.pipe(stream);
    
    stream.on('finish', () => {
        console.log("✅ The QR code has been generated and saved!");
    });
    stream.on('error', (err) => {
        console.log("❌ Error saving file: ", err);
    })
}
catch (err) {
    console.error("Something went wrong with the prompt: ", err);
}
