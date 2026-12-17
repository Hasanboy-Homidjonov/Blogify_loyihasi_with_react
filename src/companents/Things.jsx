
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Things() {
    let [posts, setPosts] = useState([]);
    let [category, setCategory] = useState("All");

    useEffect(() => {
        async function getData() {
            try {
                let res = await fetch(
                    "https://blogify-oquvchi.vercel.app/api/posts"
                );

                if (!res.ok) {
                    throw new Error("API da xatolik");
                }

                let data = await res.json();
                setPosts(data.posts);

            } catch (error) {
                console.log(error);
                toast.error("Ma'lumot olishda xatolik");
            }
        }

        getData();
    }, []);

    let categories = [
        "All",
        "Technology",
        "Productivity",
        "Design"
    ];

    let filteredPosts = category === "All"
        ? posts
        : posts.filter((post) => post.category === category);

    return (
        <section className="things-section">
            <div className="things-container">

                <div className="category-tabs-wrapper">
                    <div className="category-tabs">

                        {categories.map((item) => (
                            <button
                                key={item}
                                onClick={() => setCategory(item)}
                                className={`category-tab ${
                                    category === item ? "active" : ""
                                }`}
                            >
                                {item}
                            </button>
                        ))}

                    </div>
                </div>

                <div className="posts-grid">

                    {filteredPosts.map((post) => (
                        <article className="post-card" key={post.id}>

                            <div className="post-image">
                                <img src={post.image} alt={post.title} />

                                <span className="post-badge">
                                    {post.category}
                                </span>
                            </div>

                            <div className="post-body">

                                <div className="post-date">
                                    <span>📅</span>
                                    <span>
                                        {new Date(post.createdAt)
                                            .toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric"
                                            })}
                                    </span>
                                </div>

                                <h3>{post.title}</h3>
                                <p>{post.excerpt}</p>

                                <Link
                                    to={`/postDetails/${post.id}`}
                                    className="read-more"
                                >
                                    Read more <span>→</span>
                                </Link>

                            </div>
                        </article>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default Things;
