// components/WhatsAppButton.js 

import { FaWhatsapp } from "react-icons/fa"; 
import "./WhatsAppButton.css";

const WhatsAppButton = () => {
  const phoneNumber = "923704807762"; // without +

  const whatsappLink = `https://wa.me/${phoneNumber}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={40} />
    </a>
  );
};

export default WhatsAppButton;