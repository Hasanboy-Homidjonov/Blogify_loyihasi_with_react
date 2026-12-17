
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function RelaThing({ currentPost }) {
    let [posts, setPosts] = useState([]);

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

    let relatedPosts = posts.filter((post) =>
        post.id !== currentPost.id &&
        post.category === currentPost.category
    );

    return (
        <section className="related-posts-section">
            <div className="related-posts-container">

                <h2 className="related-posts-title">
                    Related Posts
                </h2>

                <div className="related-posts-grid">

                    {relatedPosts.slice(0, 2).map((post) => (
                        <article className="post-card" key={post.id}>

                            <div className="post-image">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                />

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

export default RelaThing;
