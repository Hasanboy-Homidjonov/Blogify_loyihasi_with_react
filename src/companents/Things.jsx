import { Link } from "react-router-dom";
import heroImg from "../assets/Imags/hero.png";

function Things() {
  return (
    <section className="things-section">
      <div className="things-container">
        {/* Kategoriya tugmalari */}
        <div className="category-tabs-wrapper">
          <div className="category-tabs">
            <button className="category-tab active">All</button>
            <button className="category-tab">Technology</button>
            <button className="category-tab">Productivity</button>
            <button className="category-tab">Design</button>
          </div>
        </div>

        {/* Post kartalari */}
        <div className="posts-grid">
          {/* 1 ta statik namuna karta (Backend ulanganda o'chirasiz) */}
          <article className="post-card">
            <div className="post-image">
              <img src={heroImg} alt="The Future of Web Development" />
              <span className="post-badge">Technology</span>
            </div>

            <div className="post-body">
              <div className="post-date">
                <span>📅</span>
                <span>Nov 20, 2025</span>
              </div>

              <h3>The Future of Web Development</h3>
              <p>
                Exploring the latest trends and technologies shaping the future
                of web development in 2024.
              </p>

              <Link to="/postDetails" className="read-more">
                Read more <span>→</span>
              </Link>
            </div>
          </article>

          {
            /*
            backend ulanganda ochiladi:

            posts.map((post) => (
              <article className="post-card" key={post.id}>
                <div className="post-image">
                  <img src={post.image} alt={post.title} />
                  <span className="post-badge">{post.category}</span>
                </div>
                <div className="post-body">
                  <div className="post-date">
                    <span>📅</span>
                    <span>{post.date}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <Link to={`/postDetails/${post.id}`} className="read-more">
                    Read more <span>→</span>
                  </Link>
                </div>
              </article>
            ))
            */
          }
        </div>
      </div>
    </section>
  );
}

export default Things;