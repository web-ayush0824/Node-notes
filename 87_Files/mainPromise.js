import fs from "fs/promises"


// This will help to read our file 
let a = await fs.readFile("ayush1.txt")


// This wil write in our file. It will remove the previous data
let b = await fs.writeFile("ayush1.txt","\nThis is a good file")

// It will add the line 
let c = await fs.appendFile("ayush1.txt","\nThis is a good file and we will do somethign great")
console.log(a.toString(),b)