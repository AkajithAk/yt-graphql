import User from "./Module/User.js"
// let users = [
//     {
//         id:"1",
//         name:"ddd",
//         email:"ddd@mail.com"
//     },
//     {
//         id:"2",
//         name:"bbb",
//         email:"bbb@mail.com"
//     },
//     {
//         id:"3",
//         name:"ccc",
//         email:"ccc@mail.com"
//     },
//     {
//         id:"4",
//         name:"ddd",
//         email:"ddd@mail.com"
//     },
// ]

const resolver ={
    Query: {
        getUsers:async()=>{
           return await  User.find()
        }
    },
    Mutation:{
        addUser: async(_,{name,email})=>{
            const newUser= await User.create({
                name,
                email
            })
            // return newUser
            return User.find()
        },
        updateUser:async(_,{id,name,email})=>{
            // const user = users.find(data=>data.id===id)
            // user.name = name
            // user.email = email

            // return user
            const user =await User.findByIdAndUpdate(id,{
                name,email
            },
            {new: true}

        )
        return user
        },
        deleteUser: async(_,{id})=>{
           const deletedUser = await User.findByIdAndDelete(id)
           return !!deletedUser
        }
    }
}

export default resolver