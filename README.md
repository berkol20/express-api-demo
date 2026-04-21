Express.js RESTful API Demo
A clean and modular implementation of a RESTful API using Node.js and Express.js. This project demonstrates the "Controller-Service" pattern, showcasing a clear separation of concerns between HTTP request handling and business logic.

Project Features
Full CRUD Operations: Implementation of Create, Read, Update, and Delete functionalities.

Layered Architecture: Decoupling of route controllers from service logic for better maintainability.

Error Handling: Robust validation for non-existent resources (404 errors).

REST Standards: Proper use of HTTP methods (GET, POST, PUT, DELETE) and status codes.

 Architectural Pattern: Controller-Service
The project is structured to ensure that the Controller (this module) only handles:

Extracting data from the request (req.params, req.body).

Calling the appropriate method in the userService.

Sending the correct HTTP response and status code back to the client.

 Tech Stack
Runtime: Node.js

Framework: Express.js

Pattern: Service-Layer Architecture
