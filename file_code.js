const fs = require('fs');

const SYMBOLS_PER_PAGE = 100 * 10 
const book = fs.readFileSync(
    './book.txt',
    {
        encoding: 'utf8',
        flag: 'r'
    }
);

function countPages(symbolsInBook, symbolsOnPages){
    if (typeof symbolsOnPages !== 'number' || typeof symbolsInBook !== 'number'){
        return 0
    }

    if (symbolsOnPages <= 0 || symbolsOnPages == null || symbolsOnPages == undefined){
        return 0
    }
    

    return Math.ceil (symbolsInBook / Math.abs(symbolsOnPages));
}

function getPage(thisBook, pageNumber){
    const startIndex = SYMBOLS_PER_PAGE * (pageNumber - 1);
    let endIndex = SYMBOLS_PER_PAGE * pageNumber;

    if (startIndex >= thisBook.length) {
        return null; 
    }
    
    if (endIndex > thisBook.length) {
        endIndex = thisBook.length;
    }

   
    let pageContent = thisBook.slice(startIndex, endIndex);

    
    if (endIndex === thisBook.length) {
        return pageContent;
    }
    
    
    const lastSpaceIndex = pageContent.lastIndexOf(' ');
    
    
    if (
        startIndex > 0 && 
        thisBook[endIndex] !== ' ' && 
        thisBook[endIndex] !== '\n' && 
        thisBook[endIndex] !== '\r' && 
        
        thisBook[endIndex - 1] !== ' ' && 
        thisBook[endIndex - 1] !== '\n' && 
        thisBook[endIndex - 1] !== '\r'
    ) {
        if (lastSpaceIndex !== -1) {
            pageContent = pageContent.substring(0, lastSpaceIndex);
        }
       
    }
    
    return pageContent;
}

function printPageInfo(book, pageNumber) {
    const pageText = getPage(book, pageNumber);
    if (pageText === null) {
        console.log(`\ Сторінка ${pageNumber} не існує.`);
        return;
    }
    console.log(`\n===  Сторінка ${pageNumber} (Довжина: ${pageText.length}) ===`);
    console.log(pageText);
    console.log(`==================================================================`);
    return pageText;
}


const pagesCount = countPages(book.length, SYMBOLS_PER_PAGE);
console.log(` Приблизна кількість сторінок (за символами): ${pagesCount}`);

const page1Text = printPageInfo(book, 1);
const page2Text = printPageInfo(book, 2);

