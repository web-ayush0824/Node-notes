// Npm i express to install express js 

// Express help us to do middle ware things and it help in routing(read, write, update, delete). and interact with database.
// We cannot server static files in http package.  Security issues are also there and for get and post request we have to write codes so to solve all these problem we use express 

// It will start a server at 3000 port 
const express = require('express')
const app = express()
const port = 3000
  
// app.get, app.post, app.put, app.delete(path, handler)

// By default get request get on server 
app.get('/', (req, res) => {
  res.send('Hello World!')
})

// If i type localhost:300/about then i will get to this page 
app.get('/about', (req, res) => {
  res.send('About Us')
})
app.get('/contact', (req, res) => {
  res.send('Contact Us')
})

// Now in any url my page will get open. This is the beauty of express js that we don't have to create slug for each page we can create one and then it will get updated automatically 

// Param:- It will make the variables like :slug localhost:3000/about
// Query:- After question mark things are query. localhost:3000/about?mode=dark
app.get('/:slug', (req, res) => {
  res.send(`Hello ${req.params.slug}`)
})


// Static method in expressjs. It is used in middleware. and express.static means that make the public folder public available
app.use(express.static('public'))

// It will make the files public available. You need to create a folder named public and put files over there 



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})