import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
// import '../../public/assets/css/whatsAppButton.css';
// import styles from './whatsAppButton.module.css';

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    // Add your WhatsApp URL here
    window.open('https://wa.me/96179139952', '_blank');
  };

  return (
    <div className="whatsapp-button" onClick={handleWhatsAppClick}>
      <FaWhatsapp className="whatsapp-icon" />
    </div>
  );
};

export default WhatsAppButton;