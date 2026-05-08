const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory users array
let users = [];

/*
    POST API
    Add User
*/
app.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    // Validation
    if (!name || !email) {
      return res.status(400).json({
        message: "Name and Email are required",
      });
    }

    // Create user object
    const newUser = {
      id: Date.now(),
      name,
      email,
    };

    // Store user
    users.push(newUser);

    // Success response
    res.status(201).json({
      message: "User added successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});

/*
    GET API
    Fetch All Users
*/
app.get("/users", async (req, res) => {
  try {
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
});
// DELETE USER API
app.delete("/users/:id", async (req, res) => {

    try {

        const userId = Number(req.params.id);

        users = users.filter(
            (user) => user.id !== userId
        );

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});
// UPDATE USER API
app.put("/users/:id", async (req, res) => {

    try {

        const userId = Number(req.params.id);

        const { name, email } = req.body;

        users = users.map((user) => {

            if (user.id === userId) {

                return {
                    ...user,
                    name,
                    email
                };

            }

            return user;

        });

        res.status(200).json({
            message: "User updated successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
