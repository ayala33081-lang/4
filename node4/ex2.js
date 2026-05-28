import fs from 'fs/promises';
import colors from 'colors';

colors.setTheme({
greenUnderLine: ['green', 'underline']});

fs.readFile(`./node4/products.txt`, 'utf-8')
    .then((data) => {
        const prodacts = data.split('\n');
        const listColors = [colors.yellow, colors.red, colors.green,colors. blue, colors.cyan];
        prodacts.forEach((prodact,index) => {
            console.log(listColors[index % listColors.length](prodact));
        });
    })
    .catch((err) => {
        console.log('שגיאה בקריאת הקובץ:', err.message);
    }); 