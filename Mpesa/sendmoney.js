async function sendMpesa(phone, amount) {
  const token = await getAccessToken();

  await axios.post(
    "https://sandbox.safaricom.co.ke/mpesa/b2c/v1/paymentrequest",
    {
      InitiatorName: "testapi",
      SecurityCredential: "YOUR_ENCRYPTED_PASSWORD",
      CommandID: "BusinessPayment",
      Amount: amount,
      PartyA: "600XXX",
      PartyB: phone,
      Remarks: "Task payment",
      QueueTimeOutURL: "https://yourdomain.com/timeout",
      ResultURL: "https://yourdomain.com/result",
      Occasion: "Payment"
    },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}