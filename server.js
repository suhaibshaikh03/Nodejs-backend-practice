// baseurl = ip + port
const express = require('express')
const app = express()

const port = 5000
//for req.body
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.get("/",(req,res)=>{
    res.send("Hello World")
})
app.post("/",(req,res)=>{
    res.send('Got a POST request')
})

// query parameters
app.get('/products',(req,res)=>{
    console.log("Fetching data", req)
    const category = req.query.category;
    const username = req.query.username;
    if(!category){
        return res.status(400).json({error : "Category is required in query params"})
    }
    if(!username){
        return res.status(400).json({error : "Username is required"})
    }
    res.json([
        { id:1, name:"Product A", price:22},
        { id:2, name:"Product B", price:16},
        { id:3, name:"Product C", price:15}

    ])
})

app.post('/products',(req,res)=>{
    res.send('Got a POST request')
})
app.post('/create/products', (req, res) =>{
    console.log("Creating a new product...", req.body)
    if(!req.body){
        res.status(400).json({error:"Body is required"})
    }
    res.json({message : "Product created successfully", product:req.body})
})

app.get('/getProduct/:id',(req, res)=>{
    const products =[
    { id:1, name:"Product A", price:22},
    { id:2, name:"Product B", price:16},
    { id:3, name:"Product C", price:15}
    ]
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ error: 'Product not found' });
    }
})

app.listen(port, () => {
    console.log(`Server is listening at http://localhost:${port}`)

})

