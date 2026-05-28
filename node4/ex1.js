import leftPad from "left-pad";
import fs from 'fs/promises';
import { titleCase } from "title-case";
import colors, { green } from "colors";


const text = "hello world";
let fileContent ="";
for (let i = 1; i <= 15; i++) {
    if(i%2!==0){
        console.log(leftPad(titleCase(text), text.length + i));
        fileContent+=leftPad(titleCase(text), text.length + i) + "\n";
    }
    else{console.log(leftPad(text, text.length + i));
        fileContent+=leftPad(text, text.length + i) + "\n";
    }
    
}  

fs.writeFile(`ex1.txt`, fileContent)
    .then(() => {
        console.log('הכתיבה לקובץ הושלמה!');
    })
    .catch((err) => {
        console.log('שגיאה בכתיבה לקובץ:', err.message);
    }); 