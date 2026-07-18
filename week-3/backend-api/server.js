// Import required packages
const express = require("express");
const cors = require("cors");
const { z } = require("zod");
const logger = require("./logger");
const axios = require("axios");


// Initialize Express application
const app = express();


// Server port
const PORT = 3000;



// ===============================
// Temporary In-Memory Database
// ===============================
// This simulates a database for storing users
let users = [
    {
        id: 1,
        name: "Yazan",
        email: "yazan@test.com"
    }
];



// ===============================
// User Data Validation Schema
// ===============================
// Zod is used to validate incoming user data
const userSchema = z.object({
    name: z.string().min(2),
    email: z.string().email()
});




// ===============================
// Middleware Configuration
// ===============================
app.use(cors());
app.use(express.json());




// ===============================
// Health Check Endpoint
// ===============================
// Test if the backend API is running
// URL: GET http://localhost:3000/
app.get("/", (req, res) => {

    res.json({
        message: "Backend API is running"
    });

});




// ===============================
// CRUD Operation 1: READ USERS
// ===============================
// Get all users
// URL: GET http://localhost:3000/users
app.get("/users", (req, res) => {

    res.json(users);

});





// ===============================
// CRUD Operation 2: CREATE USER
// ===============================
// Create a new user
// URL: POST http://localhost:3000/users
//
// Example Body:
// {
//    "name": "Ali",
//    "email": "ali@test.com"
// }

app.post("/users", (req, res) => {


    // Validate request body
    const result = userSchema.safeParse(req.body);


    // Return validation error
    if (!result.success) {

        return res.status(400).json({
            message: "Invalid data",
            errors: result.error.errors
        });

    }



    // Create new user object
    const newUser = {

        id: users.length + 1,
        ...result.data

    };



    // Save user
    users.push(newUser);



    // Create log record
    logger.info("New user created", {

        userId: newUser.id,
        name: newUser.name

    });



    res.status(201).json({

        message: "User created successfully",
        user: newUser

    });


});






// ===============================
// CRUD Operation 3: UPDATE USER
// ===============================
// Update existing user by ID
// URL: PUT http://localhost:3000/users/:id
//
// Example:
// PUT http://localhost:3000/users/1

app.put("/users/:id", (req, res) => {


    const id = Number(req.params.id);



    // Find user
    const user = users.find(user => user.id === id);



    if (!user) {

        return res.status(404).json({

            message: "User not found"

        });

    }




    // Validate updated data
    const result = userSchema.safeParse(req.body);



    if (!result.success) {

        return res.status(400).json({

            message: "Invalid data",
            errors: result.error.errors

        });

    }




    // Update user information
    user.name = result.data.name;
    user.email = result.data.email;




    // Save update log
    logger.info("User updated", {

        userId: user.id,
        name: user.name

    });




    res.json({

        message: "User updated successfully",
        user

    });


});







// ===============================
// CRUD Operation 4: DELETE USER
// ===============================
// Delete user by ID
// URL: DELETE http://localhost:3000/users/:id
//
// Example:
// DELETE http://localhost:3000/users/1

app.delete("/users/:id", (req, res) => {


    const id = Number(req.params.id);



    // Find user index
    const userIndex = users.findIndex(user => user.id === id);



    if (userIndex === -1) {

        return res.status(404).json({

            message: "User not found"

        });

    }




    // Remove user
    const deletedUser = users.splice(userIndex, 1);




    // Save delete log
    logger.info("User deleted", {

        userId: deletedUser[0].id,
        name: deletedUser[0].name

    });





    res.json({

        message: "User deleted successfully",
        user: deletedUser[0]

    });


});








// ===============================
// n8n Workflow Integration Endpoint
// ===============================
// This endpoint triggers an n8n workflow
//
// Backend
//      |
//      | HTTP POST Request
//      ↓
// n8n Webhook
//      |
//      ↓
// Workflow Processing
//      |
//      ↓
// Response back to Backend
//
//
// URL:
// POST http://localhost:3000/trigger-workflow

app.post("/trigger-workflow", async (req, res) => {


    try {


        // Send request to n8n webhook
        const response = await axios.post(

            "http://localhost:5678/webhook-test/backend-trigger",

            {

                message: "Triggered from Backend API"

            }

        );




        // Log successful workflow trigger
        logger.info("n8n workflow triggered");




        res.json({

            message: "Workflow triggered successfully",

            n8nResponse: response.data

        });



    } catch (error) {



        // Log workflow error
        logger.error("n8n workflow failed", {

            error: error.message

        });




        res.status(500).json({

            message: "Failed to trigger workflow"

        });


    }


});



// ===============================
// Start Backend Server
// ===============================
app.listen(PORT, () => {


    console.log(`Server running on port ${PORT}`);


});