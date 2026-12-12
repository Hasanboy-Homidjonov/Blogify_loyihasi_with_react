import { Link } from "react-router-dom";
import heroImg from "../assets/Imags/hero.png";

function RelaThing() {
  return (
    <section className="related-posts-section">
      <div className="related-posts-container">
        <h2 className="related-posts-title">Related Posts</h2>

        <div className="related-posts-grid">
          {/* 1-statik karta */}
          <article className="post-card">
            <div className="post-image">
              <img src={heroImg} alt="Mastering Productivity" />
              <span className="post-badge">Productivity</span>
            </div>

            <div className="post-body">
              <div className="post-date">
                <span>📅</span>
                <span>Nov 18, 2025</span>
              </div>

              <h3>Mastering Productivity</h3>
              <p>
                Proven strategies and tools to boost your productivity and
                achieve your goals faster.
              </p>

              <Link to="#" className="read-more">
                Read more <span>→</span>
              </Link>
            </div>
          </article>

          {/* 2-statik karta */}
          <article className="post-card">
            <div className="post-image">
              <img src={heroImg} alt="Design Principles That Matter" />
              <span className="post-badge">Design</span>
            </div>

            <div className="post-body">
              <div className="post-date">
                <span>📅</span>
                <span>Nov 15, 2025</span>
              </div>

              <h3>Design Principles That Matter</h3>
              <p>
                Essential design principles every creator should know to build
                stunning user experiences.
              </p>

              <Link to="#" className="read-more">
                Read more <span>→</span>
              </Link>
            </div>
          </article>

          {
            /*
            backaend kelsa:

            relatedPosts.slice(0, 2).map((post) => (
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

export default RelaThing;