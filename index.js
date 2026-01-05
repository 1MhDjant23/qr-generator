import inquirer from "inquirer";
import qr from 'qr-image';
import fs from 'node:fs';
// import { svg } from "qr-image/lib/vector";

const answers = await inquirer.prompt([
    {
        type: "input",
        message: "Enter your URL",
        name: "URL",
        validate: (input) => {
            if (input.includes("http")) {
                return true;
            }
            return "Please enter a valid URL starting with http/https";
        }
    }
]);
console.log(answers);
try {
    const   url = answers.URL;
    console.log(`URL is: ${url}`);
    var     qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream("qr_image.png"));
} catch (error) {
    console.log("error");
}

console.log("here first");