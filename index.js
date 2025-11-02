const express = require('express');
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const cors = require('cors');
const app =express();
const port =process.env.PORT || 3000

// middleware
app.use(cors())
app.use(express.json())
const uri =
  "mongodb+srv://smartDBuser:93Q5mwbkp25Os4ej@cluster0.cydeyqc.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });
async function run() {
  try{
    await client.connect();
    const database=client.db('smart_db');
    const productCollection =database.collection('products')
    // post  data in the  Database
     app.post("/products", async (req, res) => {
       const newProduct = req.body;
       const result = await productCollection.insertOne(newProduct);
       res.send(result);
     });

    // Delate data form Database
    app.delete('/products/:id', async(req , res)=>{
      const id=req.params.id;
      const query={_id: new ObjectId(id)}
      const result =await productCollection.deleteOne(query)
      res.send(result)
    }) 
    //  update data in the Database
    app.patch('/products/:id',async (req,res)=>{
      const id =req.params.id;
      const query={_id:new ObjectId(id)};
      const updteProduct =req.body;
      const updateDocument = {
        $set:updteProduct
      };
      const result =await productCollection.updateOne(query,updateDocument)
      res.send(result)
      
    })

    // get all data form Database
    app.get('/products', async(req,res)=>{
      const cursor =productCollection.find()
      const result =await cursor.toArray();
      res.send(result)
    })
    // get single data form the Database
    app.get('/products/:id', async(req,res)=>{
      const id =req.params.id;
      const query ={_id: new ObjectId(id)}
      const result =await productCollection.findOne(query);
      
      res.send(result)
    })
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  }
  finally{

  }
}
run().catch(console.dir)
app.get('/',(req,res) =>{
  res.send('Smart details server')
})

app.listen(port,()=>{
  console.log(`Example app listening on port${port}`);
})