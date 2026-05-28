import leftPad from "left-pad";
import fs from 'fs/promises';

const text = "Hello world";
let fileContent ="";
for (let i = 1; i <= 15; i++) {
    console.log(leftPad(text, text.length + i));
    fileContent+=leftPad(text, text.length + i) + "\n";
}  

fs.writeFile(`ex1.txt`, fileContent)
    .then(() => {
        console.log('הכתיבה לקובץ הושלמה!');
    })
    .catch((err) => {
        console.log('שגיאה בכתיבה לקובץ:', err.message);
    }); 