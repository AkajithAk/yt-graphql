let users = [
    {
        id:"1",
        name:"ddd",
        email:"ddd@mail.com"
    },
    {
        id:"2",
        name:"bbb",
        email:"bbb@mail.com"
    },
    {
        id:"3",
        name:"ccc",
        email:"ccc@mail.com"
    },
    {
        id:"4",
        name:"ddd",
        email:"ddd@mail.com"
    },
]

const resolver ={
    Query: {
        getUsers:()=>users
    },
    Mutation:{
        addUser(_,{name,email}){
            const newUser= {
                id: String(users.length + 1),
                name,
                email
            }
            users.push(newUser)
            // return newUser
            return users
        },
        updateUser(_,{id,name,email}){
            const user = users.find(data=>data.id===id)
            user.name = name
            user.email = email

            return user
        },
        deleteUser(_,{id}){
           const userIndex = users.findIndex(data=>data.id===id)
           users.splice(userIndex,1)
            
           return true
        }
    }
}

export default resolver