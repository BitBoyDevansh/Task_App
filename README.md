Task Manager Web Application
1. Project Title & Goal
Task Manager Web Application — A simple full-stack web app that allows users to add, view, and delete tasks with data persisted using a JSON file.

2. Setup Instructions
Prerequisites
Node.js (v16 or above)
Any modern browser (Chrome, Edge, Firefox)

Steps to Run the Project
# 1. Clone the repository
git clone (https://github.com/BitBoyDevansh/Task_App)

# 2. Navigate to project folder
cd Task_App

# 3. Install dependencies
npm install

# 4. Start the server
node server.js

Open in Browser
http://localhost:3000

3. The Logic (How I Thought)
🔹 Why did I choose this approach?

I used Node.js with Express to build a lightweight backend API.
Tasks are stored in a JSON file, which avoids database complexity while still providing persistence.
The frontend uses JavaScript, HTML, and CSS to clearly demonstrate DOM manipulation and API interaction without frameworks.
RESTful endpoints (GET, POST, DELETE) keep the architecture clean and scalable.

🔹 Hardest Bug Faced & How I Fixed It
Problem:
While deleting tasks, the app returned a 404 Not Found error.
Reason:
Old task entries in task.json did not contain an id, causing the DELETE request URL to become /task/undefined.

Solution:
Reset the task.json file to an empty array.
Ensured each task gets a unique ID using Date.now().
Added proper frontend-to-backend ID handling.
This fixed the route mismatch and deletion started working correctly.

4. Output Screenshots
Home Page
These screenshots confirm that task creation, display, and deletion are functioning correctly.

5. Future Improvements (If I Had 2 More Days)

Add Edit Task functionality
Add Task Completion (Checkbox) feature
Replace JSON storage with MongoDB
Add User Authentication
Improve UI responsiveness for mobile devices.
