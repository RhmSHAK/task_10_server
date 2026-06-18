const express = require('express');
const cors = require('cors');
  
const app = express();
app.use(cors());
app.use(express.json());
const port = 3000;

app.use(express.json());

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');


const uri = "mongodb+srv://officeTask:z3tuK0FUkL0eQJbg@cluster0.cmkpjft.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    
    const database = client.db("officeTask");
    const collection1 = database.collection("products");

    app.get('/products', async (req, res) => {
      const cursor = collection1.find({});
      const tasks = await cursor.toArray();
      res.send(tasks);
    });

    app.get('/products/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const task = await collection1.findOne(query);
      res.send(task);
    });

    app.post('/addProduct', async (req, res) => {
      const task = req.body;
      const result = await collection1.insertOne(task);
      res.send(result);
    });

    
    app.delete('/deleteProduct/:id', async (req, res) => {
      // const id = parseInt (req.params.id);
      const id = req.params.id;
      console.log(id);
      const query = { _id: new ObjectId(id) };
      console.log(query._id);
      const result = await collection1.deleteOne(query);
      res.send(result);
    });

    app.put('/updateProduct/:id', async (req, res) => {
      const id = req.params.id;
      const updatedTask = req.body; 

        const result = await collection1.updateOne({ _id: new ObjectId(id) }, { $set: updatedTask });
        res.send(result);
    }); 


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);





app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});