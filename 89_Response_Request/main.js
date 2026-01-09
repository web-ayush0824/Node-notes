const express = require('express')
const blog = require('./routes/blog')
const app = express()
const port = 3001

// All the blog request will now be handled by routes blog file. This is called routing where in one files on thing is getting handled
app.use('/blog', blog)
app.use(express.static("public"));

// Anything in get request it is visible in url. It can easily be checked in terminal
app.get('/', (req, res) => {x
    console.log("Hey this is get request");
  res.send('Hello World!')
})

// If you want to put some sensitive information in the url then we use post method 
app.post('/', (req, res) => {
    console.log("Hey this is post request");
  res.send('Hello World! Post method')
})

// This is used to update things. To test this we use same as post method
app.put('/', (req, res) => {
    console.log("Hey this is put request");
  res.send('Hello World! Put method')
})


app.delete('/', (req, res) => {
    console.log("Hey this is delete request");
  res.send('Hello World! delete method')
})

// Chaining of request 
app.get('/', (req, res) => {
    console.log("Hey this is get request");
  res.send('Hello World!')
}).post('/', (req, res) => {
    console.log("Hey this is post request");
  res.send('Hello World! Post method')
}).put('/', (req, res) => {
    console.log("Hey this is put request");
  res.send('Hello World! Put method')
}).delete('/', (req, res) => {
    console.log("Hey this is delete request");
  res.send('Hello World! delete method')
})

app.get('/index', (req, res) => {
    // It is shown in console 
    console.log("Hey this is index");
    // It is shown in page 
  // res.send('Hello World! index')

//   To render proper html files 
  res.sendFile("documents/index.html",{root:__dirname})
})

// It will show the json dataset 
app.get("/api",(req,res)=>{
    res.json({a:1,b:2})
})


// For Api Testing we would be using postman  in postman we can send get, post, put and delete request to the server


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})