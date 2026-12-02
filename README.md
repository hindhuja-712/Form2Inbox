# 📧 Form2Inbox

### *From Form Submission to Inbox — Automatically.*

An automated email notification system built using **Google Forms, Google Sheets, and Google Apps Script**. Whenever someone submits a Google Form, the system automatically processes their response and sends a personalized confirmation email to their registered email address.

---

## 🚀 Project Overview

Form2Inbox eliminates the need to manually send confirmation emails after receiving form submissions.

The system connects Google Forms with Google Sheets and Google Apps Script to automate the entire process.

## ✨ Features

- 📝 Collect user details through Google Forms.
- 📊 Automatically store responses in Google Sheets.
- ⚡ Trigger Apps Script whenever a new form response is submitted.
- 📩 Send personalized confirmation emails automatically.
- 🔄 Support multiple email recipients.
- ⏱️ Reduce manual work through event-driven automation.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Google Forms | Collect user information |
| Google Sheets | Store form responses |
| Google Apps Script | Automate email sending |
| Gmail | Deliver confirmation emails |
| GitHub | Source code storage and version control |

## 🔄 System Workflow

1. User submits the Google Form.
2. Google Sheets automatically stores the response.
3. Apps Script trigger detects the new submission.
4. The script retrieves the submitted name and email address.
5. Gmail automatically sends a personalized confirmation email.
6. The user receives the confirmation in their inbox.

## ⚙️ Setup and Implementation Procedure

### Step 1: Sign in to Google

- Open [Google](https://www.google.com/).
- Sign in using your Google account.
- Make sure you have access to Google Forms, Sheets, and Apps Script.

### Step 2: Create a Google Form

- Open [Google Forms](https://forms.google.com/).
- Create a new blank form.
- Give your form a suitable title.
- Add the required questions:
  - Name
  - Register
  - Email Address
- Set the questions as required.

### Step 3: Link Google Form with Google Sheets

- Open your Google Form.
- Navigate to the **Responses** tab.
- Click the green Google Sheets icon.
- Select **Create a new spreadsheet**.
- Enter a spreadsheet name.
- Click **Create**.

Now, every form submission will automatically be stored in the linked spreadsheet.

### Step 4: Open Google Apps Script

- Open the linked Google Spreadsheet.
- Click **Extensions** in the top menu.
- Select **Apps Script**.
- A new Apps Script editor will open.

### Step 5: Add the Automation Code

- Remove the default `myFunction()` code.
- Add your email automation function.
- Save the Apps Script project.

### Step 6: Create an Automatic Trigger

- In Apps Script, open **Triggers** from the left sidebar.
- Click **+ Add Trigger**.
- Configure the trigger as follows:

| Setting | Value |
|---|---|
| Function to run | `sendConfirmationEmail` |
| Deployment | `Head` |
| Event source | From spreadsheet |
| Event type | On form submit |

- Click **Save**.
- Complete Google's authorization process and grant the requested permissions.

The trigger will now execute the function whenever someone submits the linked form.

### Step 7: Submit the Google Form

- Open your Google Form.
- Click Preview.
- Enter your name and email address.
- Submit the form.

### Step 8: Verify the Automation

- Open the linked Google Sheet and verify that the response is stored.
- Check the recipient's Gmail inbox.
- Check the Spam folder if the email is not visible.
- Open Apps Script → Executions to inspect the execution status.

If the execution shows **Completed**, the script ran successfully. Confirm actual email delivery by checking the recipient's mailbox.

## 📩 Sample Confirmation Email

**Subject:** Registration Successful!

**Message:**

Hi Hindhuja,

Thank you for registering!

Your registration status: Yes

Your form response has been received successfully.

Best regards,  
Email Automation Team

## 📂 Project Structure

```text
Form2Inbox/
│
├── Code.gs
└── README.md
```

## 🔐 Permissions and Security

- Google Apps Script requires authorization to send emails.
- The script runs using the Google account that created the trigger.
- Never publish passwords, access tokens, private user information, or confidential credentials.
- Use a private repository if you want to keep project details private.

## 🎯 Learning Outcomes

Through this project, I learned:

- Google Forms creation and configuration.
- Google Sheets response management.
- Google Apps Script fundamentals.
- Event-driven automation using triggers.
- Sending automated emails using GmailApp.
- Debugging and monitoring script executions.
- Integrating multiple Google services.

## 🔮 Future Enhancements

- HTML-based email templates.
- Automatic registration ID generation.
- Admin notification emails.
- Duplicate submission detection.
- Custom email subjects and messages.
- Improved error handling.

## 👩‍💻 Author

**Hindhuja G**

Built with Google Workspace and a passion for automation.

---

### ⭐ If you find this project useful, consider giving the repository a star!
