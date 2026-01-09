const fs = require("fs")
// console.log(fs)

// Fs.write.fileSync Help in creating a file and inserting data to it. It will create a file named ayush.txt.
// fs.writeFileSync("Ayush.txt","Ayush is not good he need help");
// console.log("Ending");


console.log("starting");
// Write file will make the file asynchronuly means work will be done in backend and when this codes gets executed then it will show the output. This is an example of callback hell 
fs.writeFile("ayush1.txt","Ayush is good",()=>{
    console.log("done");

    // To read that file it takes two arguments error and data 
    fs.readFile("ayush1.txt",(error,data)=>{

        // To string is used to convert data from buffer to string 
        console.log(data.toString(),error);
    })
})

// This will add some lines to our existing file 
fs.appendFile("ayush1.txt","This is a coder file",(error,data)=>{
    console.log(data);
})
console.log("ending")