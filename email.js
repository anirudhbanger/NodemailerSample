import { createTransport } from "nodemailer";

const transporter = createTransport({
  host: "smtp.example.com",
  port: 587,
  auth: {
    user: "user@example.com",
    pass: "password",
  },
});

export default transporter;