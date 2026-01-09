// We can use js in the backend with help of nodejs. Nodjs is an js engine which is used to run js in backend. Nodejs is used to create server 
// Npm full form is node package manager which is used to get packages 

// To run in terminal type node filename.js

// This code won't be visible to client 

// We initialise our project as npm to work for long term for that we use "npm init" command in terminal 
// 1. It will ask for project name
// 2. Then it will ask for version
// 3. Then it will ask for description 
// 4. It will ask for entry point. It will be file name  
// 5. Enter keywords 
// 6. Author:- Ayush 

// If you want to skip all these things type npm init -y 

// Then afterwards one package.json file will be created 

// To install a package write "npm intall package name". then a folder will be created named as node modules and it will hold all packages

// If we delete node modules folder then if we type "npm install" or "npm i" then all the dependicies will be downloaded automatically 

// Slugify is a package which convert string to slug 

console.log("hello World");


var slugify = require('slugify')

let a = slugify('some string') // some-string
console.log(a);

// if you prefer something other than '-' as separator
 let b = slugify('some string', '_')  // some_string
console.log(b);