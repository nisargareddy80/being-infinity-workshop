
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

console.log("I AM IN SERVER");
console.log("i am in earth");
console.log("hiiiiie hello wassup");

app.use(express.static("frontend"));
app.use(express.json());

const users = [
    {
        id: 1,
        name: "john Doe",
        image: "john.png",
        gender: "male"
    },
    {
        id: 2,
        name: "jane",
        image: "jane.png",
        gender: "female"
    }
];

var newId = 3;

// GET all users
app.get("/api/users", function(req, res) {
    if (users.length == 0) {
        return res.status(200).json({
            message: "0 user found"
        });
    }
    return res.status(200).json(users);
});

// Find user index
function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id == id) {
            return i;
        }
    }
    return -1;
}

// GET random user
app.get("/api/users/randomuser", function(req, res) {
    if (users.length == 0) {
        return res.status(404).json({
            message: "No users found"
        });
    }

    const randomIndex = Math.floor(Math.random() * users.length);
    return res.status(200).json(users[randomIndex]);
});

// GET user by ID
app.get("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    return res.status(200).json(users[index]);
});

// POST create user
app.post("/api/users", function(req, res) {
    if (!req.body.name) {
        return res.status(400).json({
            message: "name is required"
        });
    }

    if (!req.body.gender) {
        return res.status(400).json({
            message: "gender is required"
        });
    }

    if (!req.body.image) {
        return res.status(400).json({
            message: "image is required"
        });
    }

    const newUser = {
        id: newId++,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image
    };

    users.push(newUser);

    return res.status(201).json({
        message: "user created successfully",
        newUser
    });
});

// PATCH update user
app.patch("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    if (req.body.name) {
        users[index].name = req.body.name;
    }

    if (req.body.gender) {
        users[index].gender = req.body.gender;
    }

    if (req.body.image) {
        users[index].image = req.body.image;
    }

    return res.status(200).json({
        message: "user updated successfully",
        updatedUser: users[index]
    });
});

// DELETE user
app.delete("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    const deleteUser = users[index];
    users.splice(index, 1);

    return res.status(200).json({
        message: "user deleted successfully",
        deleteUser
    });
});

app.listen(port, function() {
    console.log("Server is running on port: http://localhost:" + port);
});