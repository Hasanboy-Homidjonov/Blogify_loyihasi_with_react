import { Link } from "react-router-dom";
import heroImg from "../assets/Imags/hero.png";

function Info() {
  return (
    <section className="post-info-section">
      <div className="post-info-container">
        <Link to="/posts" className="back-to-posts">
          <span>←</span> Back to Posts
        </Link>
        <span className="info-badge">Technology</span>

        <h1 className="info-title">The Future of Web Development</h1>

        <div className="info-meta">
          <div className="info-meta-item">
            <span>👤</span>
            <span>John Doe</span>
          </div>
          <div className="info-meta-item">
            <span>📅</span>
            <span>Nov 20, 2025</span>
          </div>
        </div>

        <div className="info-image">
          <img src={heroImg} alt="The Future of Web Development" />
        </div>

        <div className="info-content">
          <p>
            The landscape of web development is constantly evolving, and 2024
            promises to bring exciting new changes that will shape how we build
            and interact with web applications.
          </p>

          <h2>Modern Frameworks and Tools</h2>
          <p>
            The rise of modern frameworks like React, Vue, and Svelte has
            revolutionized how developers approach building user interfaces.
            These tools provide powerful abstractions that make it easier to
            create complex, interactive applications while maintaining clean and
            maintainable code.
          </p>

          <h2>Performance and User Experience</h2>
          <p>
            Web performance has become more critical than ever. Users expect
            lightning-fast load times and smooth interactions. Modern web
            development focuses heavily on optimizing performance through
            techniques like code splitting, lazy loading, and efficient caching
            strategies.
          </p>

          <h2>The Rise of AI Integration</h2>
          <p>
            Artificial intelligence is becoming increasingly integrated into web
            applications, from chatbots and recommendation systems to advanced
            analytics and personalization features. This trend is only expected to
            grow as AI technologies become more accessible.
          </p>

          <h2>Web3 and Decentralization</h2>
          <p>
            The concept of Web3 and decentralized applications is gaining
            traction. Blockchain technology is being explored for various use
            cases beyond cryptocurrency, including identity management, content
            distribution, and more.
          </p>

          <h2>Conclusion</h2>
          <p>
            The future of web development is bright and full of possibilities.
            By staying up-to-date with the latest technologies and best
            practices, developers can create amazing experiences that push the
            boundaries of what&apos;s possible on the web.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Info;