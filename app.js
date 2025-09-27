import express from "express";
import session from "express-session";
import {  MongoClient } from "mongodb";
import dotenv from 'dotenv'
import userAuth from "./routes/userRoutes.js";
import MongoStore from 'connect-mongo'


dotenv.config()
const app = express();
app.set('view engine','ejs')

app.use(express.urlencoded({ extended: true }));
app.use(express.json());


const url = process.env.Mongo_url

const client = new MongoClient(url)

 async function connectdb (){

  await client.connect()  
  const db = client.db('userDb')
  console.log('connected')
  app.locals.db=db
  
          
 
}
connectdb()


 app.use(session({
    secret:process.env.SECRET_KEY || "myscret",
    resave:false,
    saveUninitialized:false,
    httpOnly:true,
    store:MongoStore.create({
        client:client,
        dbName:"userDb",
        collectionName:'sessions'
      
    }),
    cookie:{
        maxAge:1000*60*60,
   
    }
}))

  

app.use('',userAuth)


app.listen(process.env.PORT ||3000,()=>{
  console.log('runnnig');
  
})


