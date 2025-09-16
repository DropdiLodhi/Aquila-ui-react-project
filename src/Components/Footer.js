import React, { useState } from "react";
import SubscribeForm from "./SubscribeForm";

function Footer() {
  const [email, setEmail] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  const handleSubscribe = () => {
    // ईमेल वैलिडेशन के लिए सिंपल रेगेक्स
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailRegex.test(email)) {
      // ईमेल वैलिड है, सबस्क्राइब मैसेज दिखाएं
      setShowMessage(true);
      setEmail("");
      
      // 3 सेकंड बाद मैसेज हटा दें
      setTimeout(() => {
        setShowMessage(false);
      }, 3000);
    } else {
      // ईमेल वैलिड नहीं है
      alert("कृपया एक वैध ईमेल पता दर्ज करें");
    }
  };

  return (
    <>
      {/* ===== Footer Start ===== */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col">
            <h2 className="footer-logo">Aquila</h2>
            <p>
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at
            </p>
            <div className="footer-social">
              <a href="#">
                <img src="/images/Group59.png" alt="linkedin" />
              </a>
              <a href="#">
                <img src="/images/Group60.png" alt="insta" />
              </a>
              <a href="#">
                <img src="/images/Group61.png" alt="facebook" />
              </a>
              <a href="#">
                <img src="/images/Group62.png" alt="twitter" />
              </a>
            </div>
          </div>
          {/* Services */}
          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              <li>Web Design/Development</li>
              <li>App Development</li>
              <li>UI/UX Design</li>
              <li>HubSpot Integration</li>
              <li>Email Marketing</li>
              <li>Website Migration</li>
            </ul>
          </div>
          {/* Location */}
          <div className="footer-col" id="contact-us">
            <h3>Location</h3>
            <ul>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  margin: "0px",
                }}
              >
                <img
                  src="/images/Group(2).png"
                  alt="email"
                  className="footer-icon"
                  // style={{
                  //   display: "flex",
                  //   alignItems: "center",
                  //   margin: "0px",
                  // }}
                />
                Email: Aquila@gmail.com
              </li>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  margin: "0px",
                }}
              >
                <img
                  src="/images/Phone.png"
                  alt="phone"
                  className="footer-icon"
                  // style={{ textAlign: "center" }}
                />
                Phone: 12345678901
              </li>
              <li
              // style={{
              //   display: "flex",
              //   alignItems: "center",
              //   margin: "0px",
              // }}
              >
                <img
                  src="/images/Group(3).png"
                  alt="location"
                  className="footer-icon"
                />
                Aquila Tech Solutions Pvt Ltd
                <br />
                B3 -226-227, SPAZE iTech Park,
                <br />
                sec 49 ,Gurugram -122018
              </li>
            </ul>
          </div>
          {/* subscribe col */}
          <div className="footer-col">
            <h3>Subscribe Us</h3>
            <p>Stay updated with the latest listings and rental tips.</p>

            <form className="subscribe-form" id="subscribeForm" onSubmit={(e) => {
              e.preventDefault();
              handleSubscribe();
            }}>
              <input
                type="email"
                id="emailInput"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="submit"
                value={"subscribe"}
                style={{
                  background: "#e76f51",
                  color: "#fff",
                  padding: "12px 24px",
                  border: "none",
                  borderRadius: "20px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "0.3s",
                }}
              />
            </form>
            <p id="message" style={{ color: "lime", display: showMessage ? "block" : "none" }}>
              ✅ Subscribed successfully!
            </p>
          </div>
        </div>
      </footer>
      <div className="footer-bottom">
        <p>Copyright 2025 Aquila Tech Solutions | All Rights Reserved.</p>
      </div>
    </>
  );
}

export default Footer;
