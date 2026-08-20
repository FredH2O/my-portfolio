"use client";
import { ChangeEvent, FormEvent, useState } from "react";
import axios from "axios";

type FormType = {
  name: string;
  email: string;
  message: string;
};

type StatusType = "success" | "error" | null;

const Form = () => {
  const [submitForm, setSubmitForm] = useState<FormType>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<StatusType>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setSubmitForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await axios.post("https://formspree.io/f/mnnpjeal", {
        name: submitForm.name,
        email: submitForm.email,
        message: submitForm.message,
      });

      setStatus("success");
      setSubmitForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="relative">
      {status === "success" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 text-white shadow-2xl">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-sky-500/10">
              <svg
                className="h-6 w-6 text-sky-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Message sent successfully
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
              Thanks for reaching out! I&apos;ll check your message and get back
              to you as soon as possible.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setStatus(null)}
                className="rounded-lg bg-sky-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 text-white shadow-2xl">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
              <svg
                className="h-6 w-6 text-red-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Something went wrong
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
              Your message couldn&apos;t be sent. Please try again later.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setStatus(null)}
                className="rounded-lg bg-slate-700 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="max-w-md p-6 mx-auto bg-white border rounded-lg shadow-md"
      >
        <div className="mb-4">
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-gray-700"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={submitForm.name}
            onChange={handleChange}
            className="w-full p-3 mt-1 text-black border border-gray-300 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="Your Name"
            required
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-700"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={submitForm.email}
            onChange={handleChange}
            className="w-full p-3 mt-1 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 placeholder:text-gray-400"
            placeholder="Your Email"
            required
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-gray-700"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={submitForm.message}
            onChange={handleChange}
            className="w-full p-3 mt-1 text-black border border-gray-300 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            rows={4}
            maxLength={500}
            placeholder="Your Message"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-3 mt-4 font-semibold text-white rounded-lg bg-sky-500 hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Form;
