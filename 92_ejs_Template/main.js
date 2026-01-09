const { render } = require('ejs');
const express = require('express')
const { dirname } = require('path')
const app = express()
const port = 3000

// EJS is a template engine. to use this write npm install ejs
// We use engine template to send put variables to the template of html 
// To set view engine. 

app.set('view engine', 'ejs');



app.get('/', (req, res) => {
    // If you want that article and des should get inside of template then we will use ejs 
    let blogTitle = "Title"
    let blogContent = "desc"
    // res.sendFile("templates/index.html",{root:__dirname})
    // Firstly we need to change .html to ejs extension and then we can send data and use data over there by the <%= name %> only and folder name should be views 
    res.render("index",{blogTitle:blogTitle, blogContent:blogContent})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})