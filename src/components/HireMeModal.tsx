import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./styles/HireMeModal.css";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const HireMeModal = ({ isOpen, onClose }: Props) => {
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    company: "",
    purpose: "",
    budget: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    emailjs
      .send(
        "service_sfhmx89",
        "template_dzaoojn",
        form,
        "gSunHrOtwFC0eSQhH"
      )
      .then(() => {
        alert("Message sent successfully 🚀");
        onClose();
      })
      .catch((error) => {
        console.error(error);
        alert("Failed to send message");
      });
  };

  if (!isOpen) return null;

  return (
    <div className="hire-modal-overlay">
      <div className="hire-modal">
        <h2>Hire Me 🚀</h2>

        <form onSubmit={sendEmail}>
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
            onChange={handleChange}
          />

          <input
            type="email"
            name="from_email"
            placeholder="Email Address"
            required
            onChange={handleChange}
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            onChange={handleChange}
          />

          <select
            name="purpose"
            required
            onChange={handleChange}
          >
            <option value="">Select Purpose</option>
            <option>Full-Time Job</option>
            <option>Freelance Project</option>
            <option>Contract Work</option>
            <option>Collaboration</option>
          </select>

          <input
            type="text"
            name="budget"
            placeholder="Budget"
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Message"
            rows={5}
            required
            onChange={handleChange}
          />

          <div className="modal-buttons">
            <button type="submit">
              Send Inquiry
            </button>

            <button
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HireMeModal;