import { Link } from "react-router-dom";
import heroImg from "../assets/Imags/hero.png"; 
function LatestPosts() {
  return (
    <section className="latest-posts">
      <div className="latest-container">
        <div className="latest-header">
          <div>
            <h2>Latest Posts</h2>
            <p>Check out our most recent articles</p>
          </div>
          <Link to="/posts" className="view-all-btn">
            View All <span>→</span>
          </Link>
        </div>

        <div className="posts-grid">
          <article className="post-card">
            <div className="post-image">
              <img src={heroImg} alt="The Future of Web Development" />
              <span className="post-badge">Technology</span>
            </div>

            <div className="post-body">
              <div className="post-date">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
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
            ================================================================
            backend ulansa ochib ishlatish uchun.

            posts.slice(0, 3).map((post) => (
              <article className="post-card" key={post.id}>
                <div className="post-image">
                  <img src={post.image} alt={post.title} />
                  <span className="post-badge">{post.category}</span>
                </div>
                <div className="post-body">
                  <div className="post-date">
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
            ================================================================
            */
          }
        </div>
      </div>
    </section>
  );
}

export default LatestPosts;