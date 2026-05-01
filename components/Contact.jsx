import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-black px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-white text-4xl font-bold mb-2">Contact</h2>
        <p className="text-gray-500 mb-10">Got a project in mind? Let's talk.</p>
        <ContactForm />
      </div>
    </section>
  );
}
