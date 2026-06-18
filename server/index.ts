import cors from "cors";
import express, { Request, Response } from "express";

type EnquiryPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
};

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function validateEnquiry(payload: EnquiryPayload) {
  const errors: Record<string, string> = {};

  if (!isNonEmptyString(payload.name)) {
    errors.name = "Name is required.";
  }

  if (!isNonEmptyString(payload.email)) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    errors.email = "A valid email is required.";
  }

  if (!isNonEmptyString(payload.phone)) {
    errors.phone = "Phone number is required.";
  } else {
    const digits = payload.phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      errors.phone = "A valid phone number is required.";
    }
  }

  return errors;
}

app.get("/api/health", (_request: Request, response: Response) => {
  response.json({ status: "ok" });
});

app.post("/api/enquiry", (request: Request<object, object, EnquiryPayload>, response: Response) => {
  const errors = validateEnquiry(request.body);

  if (Object.keys(errors).length > 0) {
    return response.status(400).json({
      success: false,
      message: "Please provide all required registration details.",
      errors
    });
  }

  const name = request.body.name as string;
  const email = request.body.email as string;
  const phone = request.body.phone as string;

  const enquiry = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    workshop: "AI & Robotics Summer Workshop",
    receivedAt: new Date().toISOString()
  };

  return response.status(201).json({
    success: true,
    message: "Registration enquiry received successfully.",
    data: enquiry
  });
});

app.listen(port, () => {
  console.log(`API server running on http://127.0.0.1:${port}`);
});
