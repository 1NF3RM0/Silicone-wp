import { type NextRequest, NextResponse } from "next/server";

const confirmationEmailTemplate = (name: string) => `
Hi ${name},

Thank you for contacting us. We have received your message and will get back to you shortly.

Best regards,
The Silicone Innovations Team
`;

const notificationEmailTemplate = (data: any) => `
New contact form submission:

Name: ${data.name}
Email: ${data.email}
Message: ${data.message}
Newsletter: ${data.newsletter ? "Yes" : "No"}
`;

export async function POST(req: NextRequest) {
  const data = await req.json();

  // TODO: Verify hCaptcha token
  // TODO: Send confirmation email
  // TODO: Send notification email
  // TODO: Send data to CRM

  console.log("Received data:", data);
  console.log("Confirmation email:", confirmationEmailTemplate(data.name));
  console.log("Notification email:", notificationEmailTemplate(data));

  return NextResponse.json({ message: "Form submitted successfully" });
}
