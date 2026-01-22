// baseurl = ip + port
const express = require('express')
const app = express()

const port = 3000

app.get('/',(req,res)=>{
    res.json([
        { id:1, name:"Suhaib", age:22},
        { id:2, name:"Usman", age:16}
    ])
})
