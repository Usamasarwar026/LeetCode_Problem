const object = {
   name: "usama",
   email: "usama@example.com"
}
console.log(object)


function clicked(){
   setCount(count + 1)
   setCount(count + 1)
} 


class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    login() {
        return `${this.name} logged in`;
    }
}

const user = new User("Usama", "usama@example.com");

console.log(user.login());