import React from "react";

function Strength() {
  return (
    <>
      <section className="strength-section">
        <h2 className="strength-title">Our Strength</h2>
        <div className="strength-container">
          <div className="strength-box">
            <img src="/images/Iocn(3).png" alt="Research" className="icon" />

            <h3>Research</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s
            </p>
          </div>
          <span>
            <img src="/images/Arrow.png" alt="hello" className="arrow" />
          </span>
          <div className="strength-box">
            {/*
            <div className="circle">
              <span>02</span>
            </div>
            */}
            <img src="/images/Iocn(2).png" alt="Design" className="icon" />
            <h3>Design</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s
            </p>
          </div>
          <span>
            <img src="/images/Arrow(1).png" alt="hello" className="arrow" />
          </span>
          <div className="strength-box">
            <img src="/images/Iocn(1).png" alt="Develop" className="icon" />

            <h3>Develop</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s
            </p>
          </div>
          <span>
            <img src="/images/Arrow(2).png" alt="hello" className="arrow" />
          </span>
          <div className="strength-box">
            <img src="/images/Iocn.png" alt="Test" className="icon" />

            <h3>Test</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Strength;
