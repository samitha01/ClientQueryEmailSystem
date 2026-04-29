Client Query Email System

This project is created to demonstrate email configuration for a client query form.

Project Description:
When a client submits a query through the HTML form, the system sends:
1. A confirmation email to the client.
2. The actual query details to the admin email.

Technologies Used:
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- Nodemailer
- Gmail SMTP

How to Run the Project:
1. Open the project folder in VS Code.
2. Open the terminal.
3. Run npm install if node_modules is not available.
4. Add email configuration details inside the .env file.
5. Run the server using: node server.js
6. Open http://localhost:3000 in the browser.
7. Submit the query form and check both emails.

Email Configuration:
EMAIL_USER is the Gmail account used to send emails.
EMAIL_PASS is the Gmail App Password.
ADMIN_EMAIL is the email address that receives the client query.