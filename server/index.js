import express from "express"
import cors from "cors"

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

import schema from "./schema.js";
import resolver from "./resolver.js";


const app = express()
app.use(cors())

const server = new ApolloServer({
    typeDefs: schema,
    resolvers: resolver
})

const startServer =async () =>{
    await server.start()

    app.use('/graphql',express.json(),expressMiddleware(server))

    app.listen(4000,()=>{
        console.log("Running....")
    })

}

startServer()