import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import "./LandingPage.css"; // Ensure ye path sahi ho

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="social-icons">
          <a href="#!" className="icon"><FaFacebook /></a>
          <a href="#!" className="icon"><FaInstagram /></a>
          <a href="#!" className="icon"><FaLinkedin /></a>
        </div>
        <p>©2024 <span>BakeMyCake</span></p>
        <p>All Rights Reserved</p>
      </div>

      <div className="footer-center">
        <h4>Know Us</h4>
        <a href="/contact">Contact Us</a>
        <a href="/about">About Us</a>
      </div>

      <div className="footer-right">
        <h4>Need Help?</h4>
        <a href="/faq">FAQ</a>
        <a href="#!">Terms & Conditions</a>
      </div>
    </footer>
  );
}

export default Footer;
