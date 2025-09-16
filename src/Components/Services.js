import React from "react";
import image1 from "../images/image1.png";

function Services() {
  return (
    <>
      <section
        className="services-section responsive-section"
        id="services"
        style={{ backgroundImage: `url(${image1})` }}
      >
        <div className="services-left">
          <h3 className="sub-title">Services</h3>
          <p className="services-text">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using
          </p>

          <div className="cta-box">
            <h4>Fuel Your Digital-First Idea</h4>
            <p>
              With 1600+ page when looking at its layout. The point of using
            </p>
            <button className="cta-btn">Get in touch →</button>
          </div>
        </div>

        <div className="services-right services-grid">
          <div className="service-card">
            <h4>Design</h4>
            <ul>
              <li>Integrated Custom Web Design</li>
              <li>Customized Logo Design</li>
              <li>Scalable E-commerce Solutions</li>
              <li>Seamless UI/UX</li>
              <img src="/images/Group2062.png" alt="logo" />
            </ul>
          </div>

          <div className="service-card">
            <h4>Development</h4>
            <ul>
              <li>Integrated Custom Web Design</li>
              <li>Customized Logo Design</li>
              <li>Scalable E-commerce Solutions</li>
              <li>Seamless UI/UX</li>
              <img src="/images/Group.png" alt="logo" />
            </ul>
          </div>

          <div className="service-card">
            <h4>Website SEO</h4>
            <ul>
              <li>Integrated Custom Web Design</li>
              <li>Customized Logo Design</li>
              <li>Scalable E-commerce Solutions</li>
              <li>Seamless UI/UX</li>
              <img src="/images/Group(1).png" alt="logo" />
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
