const express = require('express')
const app = express()
const port = 3000


// Middle wares is basically that we are modifying the request in between. Firstly request will go to this and it will check whether that file is present on this folder or not and if that file is present then it will get shown in frontend that is response
app.use(express.static("public"))

// We make a function and use it in app.use this is the way we can create our own middleware 
const myLogger = function (req, res, next) {
    console.log('LOGGED')

    // If we document use next then the request will hang out here only 
    next()
  }
  
  app.use(myLogger)


// req is request and res is response 
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})