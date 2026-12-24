import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaDownload } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const text = `
Hello Viridical!

Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}
    `;

    const whatsappUrl = `https://wa.me/6285171201182?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="contact section">
      <div className="contact-container">
        <div className="contact-info">
          <h3>LET'S TALK.</h3>
          <p>
            Have a question, project idea, or collaboration in mind?
            Feel free to send me a message.
          </p>

          <span className="contact-status">
          </span>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">NAME</label>
            <input
              id="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">EMAIL ADDRESS</label>
            <input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">SUBJECT</label>
            <input
              id="subject"
              type="text"
              placeholder="What's this about?"
              value={form.subject}
              onChange={(e) =>
                setForm({ ...form, subject: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">MESSAGES</label>
            <textarea
              id="message"
              placeholder="Write your message here..."
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              required
            />
          </div>

          <button type="submit" className="contact-submit">
            SEND MESSAGE
            <ArrowUpRight size={18} />
          </button>
          
          <a href="/CV-Viridical.pdf" download="CV-Viridical.pdf" className="contact-download" >
          <FaDownload size={15} />
            DOWNLOAD MY CV
          </a>
        </form>
      </div>
    </section>
  );
}
