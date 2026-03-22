const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let users = {}; // temporary database

// SIGNUP
app.post("/signup", (req, res) => {
  const { email } = req.body;

  if (!users[email]) {
    users[email] = { balance: 0 };
  }

  res.json({ message: "User created", balance: users[email].balance });
});

// COMPLETE TASK
app.post("/task", (req, res) => {
  const { email, amount } = req.body;

  if (!users[email]) return res.status(400).send("User not found");

  users[email].balance += amount;

  res.json({ balance: users[email].balance });
});

// WITHDRAW REQUEST
app.post("/withdraw", (req, res) => {
  const { email } = req.body;

  if (!users[email]) return res.status(400).send("User not found");

  let balance = users[email].balance;

  if (balance < 5) {
    return res.json({ message: "Minimum withdrawal is $5" });
  }

  users[email].balance = 0;

  res.json({ message: "Withdrawal requested", amount: balance });
});

app.listen(3000, () => console.log("Server running on port 3000"));



const paypal = require('@paypal/payouts-sdk');

// SETUP CLIENT
const environment = new paypal.core.SandboxEnvironment(
  "YOUR_CLIENT_ID",
  "YOUR_SECRET"
);
const client = new paypal.core.PayPalHttpClient(environment);

// SEND MONEY
async function sendPayment(email, amount) {
  const request = new paypal.payouts.PayoutsPostRequest();

  request.requestBody({
    sender_batch_header: {
      sender_batch_id: Date.now().toString(),
      email_subject: "You got paid!"
    },
    items: [{
      recipient_type: "EMAIL",
      receiver: email,
      amount: {
        value: amount.toString(),
        currency: "USD"
      },
      note: "Thanks for completing tasks"
    }]
  });

  const response = await client.execute(request);
  return response;
}