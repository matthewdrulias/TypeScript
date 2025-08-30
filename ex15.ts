type User = {
    id: number
    username: string
    role: "member" | "contributor" | "admin"
}

let userId = 0
const users: User[] = [
    { id: userId+=1, username: "john_doe", role: "member" },
    { id: userId+=1, username: "jane_smith", role: "contributor" },
    { id: userId+=1, username: "alice_jones", role: "admin" },
    { id: userId+=1, username: "charlie_brown", role: "member" },
];

function updateUser(id: number, updates: Partial<User>) {
    const selectedUser = users.find(user => user.id === id)
    if(!selectedUser) {
        console.error("User not found...")
        return
    }
    Object.assign(selectedUser, updates)
}

// updateUser(1, { username: "new_john_doe" });
// updateUser(4, { role: "contributor" });

function addNewUser(newUser: Omit<User, "id">): User {
    const createdUser: User = {
        id: userId+=1,
        ...newUser
    }
    users.push(createdUser)
    return createdUser
}

addNewUser({ username: "joe_schmoe", role: "member" })

console.log(users)
