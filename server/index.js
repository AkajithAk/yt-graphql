import express from "express"
import cors from "cors"
import mongoose from "mongoose";
import dotenv from 'dotenv'

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

import schema from "./schema.js";
import resolver from "./resolver.js";


dotenv.config()
const app = express()
app.use(cors())


const server = new ApolloServer({
    typeDefs: schema,
    resolvers: resolver
})
console.log("Mongo URL:", process.env.MONGO_URI);
const startServer =async () =>{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("mongoDB isrunning...")
    await server.start()

    app.use('/graphql',express.json(),expressMiddleware(server))

    app.listen(4000,()=>{
        console.log("Running....")
    })

}

startServer()