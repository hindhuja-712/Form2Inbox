
function sendConfirmationEmail(e) {
  const responses = e.namedValues;

  const name = responses["Name"]?.[0];
  const register = responses["Register"]?.[0];
  const email = responses["Email Address"]?.[0];

  if (!name || !email) {
    throw new Error(
      "Name or Email Address is missing. Check the column headings."
    );
  }

  const subject = "Registration Successful!";

  const body = `Hi ${name},

Thank you for registering!

Your registration status: ${register}

Your form response has been received successfully.

Best regards,
Email Automation Team`;

  GmailApp.sendEmail(email, subject, body);
}
