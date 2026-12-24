"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";

const fieldClass =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-(--color-primary) focus:border-transparent";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";
const buttonFocusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900";

function DirectContact() {
  const linkClass = "font-medium underline underline-offset-2 break-words";
  const style = { color: siteConfig.colors.primary };

  return (
    <>
      call{" "}
      <a href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className={`${linkClass} whitespace-nowrap`} style={style}>
        {siteConfig.phone}
      </a>{" "}
      or email{" "}
      <a href={`mailto:${siteConfig.email}`} className={linkClass} style={style}>
        {siteConfig.email}
      </a>
      .
    </>
  );
}

// Demo form: it checks the required fields, then says that nothing was sent.
// The fields have no `name`, so their values never leave the browser.
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const returning = useRef(false);

  // Move focus with the view so keyboard and screen reader users land on it.
  useEffect(() => {
    if (submitted) {
      resultRef.current?.focus();
    } else if (returning.current) {
      returning.current = false;
      nameRef.current?.focus();
    }
  }, [submitted]);

  if (submitted) {
    return (
      <div
        ref={resultRef}
        role="group"
        tabIndex={-1}
        aria-labelledby="form-result-title"
        aria-describedby="form-result-text"
        className="scroll-mt-24 rounded-2xl border border-gray-200 bg-gray-50 p-8 text-center focus:outline-none"
      >
        <h2 id="form-result-title" className="text-lg font-bold text-gray-900">
          Nothing was sent.
        </h2>
        <p id="form-result-text" className="mt-2 text-sm text-gray-600">
          This is a demo form. Your details were not delivered to anyone or stored. To get a
          quote, <DirectContact />
        </p>
        <button
          type="button"
          onClick={() => {
            returning.current = true;
            setSubmitted(false);
          }}
          className={`mt-6 text-sm font-medium underline underline-offset-2 ${buttonFocusClass}`}
          style={{ color: siteConfig.colors.primary }}
        >
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form
      action={() => setSubmitted(true)}
      aria-describedby="form-notice"
      className="space-y-5"
    >
      <p
        id="form-notice"
        className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700"
      >
        This is a demo form and does not send messages. To get a quote, <DirectContact />
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name <span className="text-red-600">*</span>
          </label>
          <input ref={nameRef} id="name" type="text" required autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number
          </label>
          <input id="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email Address <span className="text-red-600">*</span>
        </label>
        <input id="email" type="email" required autoComplete="email" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="service" className={labelClass}>
          Service Needed
        </label>
        <select id="service" className={fieldClass}>
          <option value="">Select a service...</option>
          {siteConfig.services.map((s) => (
            <option key={s.name} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Other">Other / Not sure</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Tell Us About Your Project <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          required
          className={`${fieldClass} resize-none`}
          placeholder="Describe what you need, when you're available, or any other details..."
        />
      </div>

      <button
        type="submit"
        className={`w-full rounded-full py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 ${buttonFocusClass}`}
        style={{ backgroundColor: siteConfig.colors.primary }}
      >
        Try the Demo Form
      </button>
    </form>
  );
}
