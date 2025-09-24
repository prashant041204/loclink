// email.js

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const to = document.getElementById("to").value;
  const name = document.getElementById("name").value;
  const subject = document.getElementById("subject").value;
  const body = document.getElementById("body").value;

  emailjs
    .send("service_42ffl04", "template_4kkz0th", {
      to_email: to,
      from_name: name,
      subject: subject,
      message: body,
    })
    .then(
      function (response) {
        alert("✅ Email sent successfully!");
        console.log("SUCCESS!", response.status, response.text);
      },
      function (error) {
        alert("❌ Failed to send email.");
        console.log("FAILED...", error);
      }
    );
});
