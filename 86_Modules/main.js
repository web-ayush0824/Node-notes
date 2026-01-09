// Modules are the codes which we are borrwoing from other developer 


// Following code it used to create a server 

// npm install --global nodemon:-  to install a nodemon package so what happens is if we do any changes in our js file then we have to restart our server nodemon prevents that.
// nodemon file_name :- to start the file in nodemon 



// With require modules we are importing the node module and we can import any modules with help of require and this is used in common js

// So thorugh require all modules are imported synchronously. but if we add "type":"modules" in package.json file then files will be imported asynchronously and after using type modules we cannout use require 
// const { createServer } = require('node:http');

// This is the way after adding type module we will import the modules and this is es6 module and require is commonjs
// import http from "http"

// Importing variables from other files. this is named import
import {a,b} from "./test.js"
console.log(a)

// Default import:- we can import anything whatevr is getting imported from the other file
import obj from "./test.js";
console.log(obj)

// For common js we will import it by 
const a = require("./test.js")

// To import modules in our html file 
{/* <script type="module" src=""></script> */}

// __filename(to get filename), dirname(to get directory name), require, module,  export  - these all names comes from a function which is already been created in commonjs

// const hostname = '127.0.0.1';
// const port = 3004;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   // If we do it with plain text then our html won't get shown 
//   res.setHeader('Content-Type', 'text/plain');


//   // To show in form of html 
//   res.setHeader('Content-Type', 'text/html');
//   res.end('Hello World<h1>Hello this is ayush</h1>');
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });


const a = requie("node:http");  // include nodejs http module

const hostname = "127.0.0.1";
const port = 3000;

const server = createServer((ressolve,reject)=>{
    ressolve.statusCode=200;
    ressolve.setHeader("Content/Type","text/plain");
    ressolve.end("Hello World");
})

server.listen((port, hostname),()=>{
    console.log(`Server is running on port http://${hostname}:${port}`)
});