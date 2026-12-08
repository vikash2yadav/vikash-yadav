import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import Button from "../../../components/Button";
import Box from "../../../components/Box";
import Input from "../../../components/Input";
import TextArea from "../../../components/TextArea";
import { contactDetailsData } from "../../../constant/sampleData";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email_from: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email_from.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedMessage) {
      setStatus({
        type: "error",
        text: "Please complete all required fields before sending.",
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: "", text: "" });

    emailjs
      .send(
        "service_bd5ddzn",
        "template_cs48k49",
        {
          email: "vy9412077@gmail.com",
          email_from: trimmedEmail,
          phone: trimmedPhone,
          name: trimmedName,
          message: trimmedMessage,
        },
        "BS_EWmVp3PR54E3_I"
      )
      .then(() => {
        setStatus({
          type: "success",
          text: "Thank you! Your message has been delivered.",
        });
        setFormData({ name: "", email_from: "", phone: "", message: "" });
      })
      .catch(() => {
        setStatus({
          type: "error",
          text: "Unable to send message right now. Please try emailing directly.",
        });
      })
      .finally(() => {
        setIsSending(false);
        setTimeout(() => {
          setStatus({ type: "", text: "" });
        }, 5000);
      });
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-100 bg-slate-50/70 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
            Get In Touch
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Let&apos;s Work Together
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Whether you&apos;re hiring for a full-stack role or have a web
            project in mind, feel free to reach out directly or send a message
            below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {contactDetailsData.map((item) => (
              <Box
                key={item.title}
                logo={item.icon}
                title={item.title}
                value={item.value}
                href={item.href}
                hint={item.hint}
              />
            ))}
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8"
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Full Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email_from"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Email Address
                  </label>
                  <Input
                    type="email"
                    name="email_from"
                    placeholder="john@example.com"
                    value={formData.email_from}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                  >
                    Project or Inquiry Details
                  </label>
                  <TextArea
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project, role, or timeline..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {status.text && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${
                    status.type === "success"
                      ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border border-rose-200 bg-rose-50 text-rose-800"
                  }`}
                >
                  {status.text}
                </div>
              )}

              <div className="mt-6">
                <Button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-slate-900 px-6 py-3.5 text-sm text-white hover:bg-rose-600"
                >
                  <span>{isSending ? "Sending Message..." : "Send Message"}</span>
                  <SendRoundedIcon sx={{ fontSize: 17 }} />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
