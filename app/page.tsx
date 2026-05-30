import { ContactForm } from "@/components/ContactForm";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="w-full bg-gradient-to-br from-purple-700 to-purple-500 py-24 text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          She Can Foundation
        </h1>
        <p className="mt-4 text-lg text-purple-100 max-w-xl mx-auto">
          Empowering women and girls through technology, education, and community.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm
                     font-semibold text-purple-700 hover:bg-purple-50 transition-colors"
        >
          Get in touch
        </a>
      </section>

      {/* Contact form */}
      <section id="contact" className="w-full max-w-lg px-4 py-20">
        <h2 className="mb-2 text-center text-2xl font-bold text-gray-800">
          Contact Us
        </h2>
        <p className="mb-8 text-center text-sm text-gray-500">
          Have a question or want to get involved? We'd love to hear from you.
        </p>
        <ContactForm />
      </section>
    </div>
  );
}
