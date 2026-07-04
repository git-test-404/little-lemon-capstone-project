import React from "react";
import { Link } from "react-router-dom";

export const Footer = () => {
  const footerLinks = [
    {
      title: "Navigation",
      links: ["Home", "About", "Menu", "Reservation", "Order online", "Login"],
    },
    {
      title: "Contact",
      links: ["Address", "Phone Number", "Email"],
    },
    {
      title: "Socials",
      links: ["Address", "Phone Number", "Email"],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <img src="/images/restaurant.jpg" alt="" />
        {footerLinks.map((column) => (
          <nav className="footer-column" key={column.title}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link}>
                  <Link to="#">{link}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
