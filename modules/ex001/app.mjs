// function welcome(name, route) {
//     return `Hello, ${name}! you accessed ${route} route`;
// }

// console.log(welcome("Rafael", "/users"));

// function checkPermission(age) {
//     if (age >= 18) return "access granted";
//     else return "access denied";
// }

// console.log(checkPermission(17));

// const result = (price, amount) => {
//     return price * amount;
// }

// console.log(result(300, 10));

// const user = {
//     id: 10,
//     name: "Rafael",
//     email: "rf@gmail.com",
//     active: true
// };

// user.active = false;
// user.role = "Developer";

// console.log(user);

const request = {
    url: "/products",
    method: "GET",
    user: {
        name: "Carlos",
        loggedIn: false
    }
};

const processRequest = (req) => {
    if (req.user.loggedIn) {
        return `User ${req.user.name} performed a ${req.method} on ${req.url}`;
    } else {
       return `Error 401: Please log in first`;
    }
}

export { processRequest, request };
