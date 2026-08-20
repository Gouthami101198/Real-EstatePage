import React, { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="pt-[72px]">
      <section className="bg-[#0b2038] py-20 text-center text-white">
        <div className="script text-[42px] text-[#d8bb7c]">Let's Talk</div>
        <h1 className="serif text-5xl font-normal">Contact Us</h1>
      </section>

      <section className="section-shell grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <div className="script text-[40px] text-[#d8bb7c]">Get in touch</div>
          <h2 className="serif text-4xl font-normal">Find your next home with us.</h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500">
            Tell us what you are looking for and our team will help you find
            a property that feels right.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-[#f7f8fa] p-6 sm:p-8">
          <input required placeholder="Your name" className="w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#d8bb7c]" />
          <input required type="email" placeholder="Email address" className="w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#d8bb7c]" />
          <input placeholder="Phone number" className="w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#d8bb7c]" />
          <textarea required rows="5" placeholder="Your message" className="w-full resize-none rounded-md border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#d8bb7c]" />
          <button className="w-full rounded-md bg-[#d8bb7c] py-3 text-xs uppercase tracking-[.15em] text-white hover:bg-[#c5a565]">
            Send Message
          </button>
          {sent && <p className="text-center text-xs text-green-600">Message submitted successfully.</p>}
        </form>
      </section>
    </main>
  );
}