
// It will get all functions from path modules 
import path from "path"

let mypath = "c:\\Users\\HP\\Desktop\\Web Development\\4. NodeJs\\87_Files\\ayush1.txt"

// It will tell you the extension which is written with file 
console.log(path.extname(mypath))

// It will give you directory address
console.log(path.dirname(mypath))

// It will tell you the file name 
console.log(path.basename(mypath))
