import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Contact — She Can Foundation",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20">
      <h1 className="mb-2 text-2xl font-bold text-gray-800">Contact Us</h1>
      <p className="mb-8 text-sm text-gray-500">
        Fill in the form below and we'll get back to you as soon as possible.
      </p>
      <ContactForm />
    </div>
  );
}
