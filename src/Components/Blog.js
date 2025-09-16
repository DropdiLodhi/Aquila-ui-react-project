import React from "react";

function Blog() {
  return (
    <>
      <section className="blog-section" id="blog">
        <h2 className="blog-title">Blog</h2>
        <div className="blog-container blog-grid">
          <div className="blog-card">
            <img src="/images/Rectangle25(3).png" alt="Blog Image" />
            <div className="blog-content">
              <h3>The most Popular Business Of the Year</h3>
              <div className="blog-footer">
                <div className="author">
                  <img src="/images/Ranold_img.jpg" alt="Author" />
                  {/* <span className="author-name">Ranold Jeff.</span> */}
                </div>
                {/* <span className="date">May 4th, 2022</span> */}
                <div className="author-detail">
                  <span className="author-name">Ranold Jeff.</span>
                  <span className="date">May 4th, 2022</span>
                </div>
              </div>
            </div>
          </div>

          <div className="blog-card">
            <img
              src="/images/Rectangle25(4).png"
              alt="Blog Image"
              style={{ borderTopLeftRadius: "12px" }}
            />
            <div className="blog-content">
              <h3>The most Popular Business Of the Year</h3>
              <div className="blog-footer">
                <div className="author">
                  <img src="/images/Ranold_img.jpg" alt="Author" />
                  {/* <span className="author-name">Ranold Jeff.</span> */}
                </div>
                <div className="author-detail">
                  <span className="author-name">Ranold Jeff.</span>
                  <span className="date">May 4th, 2022</span>
                </div>
              </div>
            </div>
          </div>

          <div className="blog-card">
            <img src="/images/Rectangle25(5).png" alt="Blog Image" />
            <div className="blog-content">
              <h3>The most Popular Business Of the Year</h3>
              <div className="blog-footer">
                <div className="author">
                  <img src="/images/Ranold_img.jpg" alt="Author" />
                  {/* <span className="author-name">Ranold Jeff.</span> */}
                </div>
                {/* <span className="date">May 4th, 2022</span> */}
                <div className="author-detail">
                  <span className="author-name">Ranold Jeff.</span>
                  <span className="date">May 4th, 2022</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Blog;
