import { gql } from "graphql-tag"

const schema =  gql`
    type User{
        id: ID!
        name: String!
        email: String!
    }
    type Query{
        getUsers: [User!]!
    }
    type Mutation{
        addUser(name: String!, email: String! ): [User!]!
        updateUser(id: ID!, name: String!, email: String!): User!
        deleteUser(id: ID!): Boolean!
    }
`;

export default schema;