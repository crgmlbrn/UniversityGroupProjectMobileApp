/**
 * File: SendEmail.js
 * Description: This is the SendEmail.js File, Purpose is to send emails to the users in the database. 
 * Author: Maulish
 */

import axios from 'axios';


// set API keys and endpoints
const SENDGRID_API_KEY = 'YOUR_SENDGRID_API_KEY';
const SENDGRID_API_URL = 'https://api.sendgrid.com/v3/mail/send';

// handles sending emails
const sendEmail = async (recipients, subject, text) => {
  const data = {
    personalizations: [
      {
        to:[{ email: 'YOUR VERIFIED SENDER' }], // your approved sender
        bcc: recipients, // send in bcc to keep user details confidential from other users
        subject: subject, 
      },
    ],
    from: { email: 'YOUR VERIFIED SENDER' },
    content: [ // main content of the email
      {
        type: 'text/plain',
        value: text,
      },
    ],
  };

  try {
    // send data to API endpoint, wait for response
    const response = await axios.post(SENDGRID_API_URL, data, {
      headers: {
        Authorization: `Bearer ${SENDGRID_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error sending email:', error.response ? error.response.data : error.message);
    throw error;
  }
};

export default sendEmail;
