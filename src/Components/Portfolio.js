import React from "react";

function Portfolio() {
  return (
    <>
      <section className="portfolio" id="portfolio">
        <div className="portfolio-track">
          <img
            src="/images/Rectangle6(1).png"
            alt="Work 1 "
            className="side left"
          />
          <img src="/images/Rectangle5.png" alt="Work 2" className="center" />
          <img
            src="/images/Rectangle6(2).png"
            alt="Work 3"
            className="side right"
          />
        </div>
      </section>
    </>
  );
}

export default Portfolio;
