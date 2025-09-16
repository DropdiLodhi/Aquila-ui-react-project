import React from "react";

function About() {
  return (
    <>
      <section className="about-section" id="about">
        {/* Left Image */}
        <div className="about-image responsive-img">
          <img src="/images/image32.png" alt="About Us" />
        </div>
        {/* Right Content */}
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, as opposed to using 'Content here, content
            here', making it look like readable English.
          </p>
          <div className="contact-card">
            <div className="contact-icon">
              <img src="/images/Black.png" alt="black " />
            </div>
            <div className="contact-text">
              <strong>Get Instant Professional Advice</strong>
              <span>
                Ready to Help : <span className="phone">+1 356 678 7897</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
