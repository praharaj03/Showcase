"use client";

import { useRef, useState } from "react";
import { sendEmail } from "@/lib/sendEmail";

export default function ContactForm() {
  const formRef = useRef();
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    sendEmail(formRef.current)
      .then(() => { setStatus("success"); formRef.current.reset(); })
      .catch(() => setStatus("error"));
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      <input
        type="text"
        name="user_name"
        placeholder="Name"
        required
        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition"
      />
      <input
        type="email"
        name="user_email"
        placeholder="Email"
        required
        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition"
      />
      <textarea
        name="message"
        placeholder="Message"
        rows={5}
        required
        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition resize-none"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && <p className="text-green-400 text-sm text-center">Message sent successfully!</p>}
      {status === "error"   && <p className="text-red-400 text-sm text-center">Something went wrong. Please try again.</p>}
    </form>
  );
}
