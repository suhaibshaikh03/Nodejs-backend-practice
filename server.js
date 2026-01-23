// baseurl = ip + port
const express = require('express')
const app = express()

const port = 5000

app.get("/",(req,res)=>{
    res.send("Hello World")
})
app.post("/",(req,res)=>{
    res.send('Got a POST request')
})

app.get('/products',(req,res)=>{
    console.log("Fetching data", req)
    const category = req.query.category;
    const username = req.query.username;
    if(!category){
        return res.status(400).json({error : "Category is required in query params"})
    }
    res.json([
        { id:1, name:"Product A", price:22},
        { id:2, name:"Product B", price:16},
        { id:2, name:"Product C", price:15}

    ])
})

app.post('/products',(req,res)=>{
    res.send('Got a POST request')
})

app.listen(port, () => {
    console.log(`Server is listening at http://localhost:${port}`)

})
