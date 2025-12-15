import { type Metadata } from "next";
import { ContactForm } from "@/src/components/features/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">Contact Us</h1>
      <ContactForm />
    </div>
  );
}
