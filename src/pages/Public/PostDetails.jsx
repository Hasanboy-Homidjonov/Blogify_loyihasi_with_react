
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Info from "../../companents/Info";
import RelaThings from "../../companents/RelaThings";

function PostDetails() {
    let { id } = useParams();

    let [post, setPost] = useState(null);
    let [loading, setLoading] = useState(true);
    let [error, setError] = useState("");

    useEffect(() => {
        let controller = new AbortController();

        async function getData() {
            setLoading(true);
            setPost(null);
            setError("");

            try {
                let url = "https://blogify-oquvchi.vercel.app/api/posts";

                let foundPost = null;

                // ID orqali bitta postni olish
                try {
                    let res = await fetch(`${url}/${id}`, {
                        signal: controller.signal
                    });

                    if (res.ok) {
                        let data = await res.json();
                        let item = data.post ?? data;

                        if (String(item?.id) === id) {
                            foundPost = item;
                        }
                    }
                } catch (error) {
                    if (controller.signal.aborted) return;
                    console.log(error);
                }

                // ID endpoint ishlamasa, umumiy API dan olish
                if (!foundPost) {
                    let res = await fetch(url, {
                        signal: controller.signal
                    });

                    if (!res.ok) {
                        throw new Error("API da xatolik");
                    }

                    let data = await res.json();

                    foundPost = data.posts.find(
                        (item) => String(item.id) === id
                    );
                }

                if (!foundPost) {
                    throw new Error("Post topilmadi");
                }

                if (!controller.signal.aborted) {
                    setPost(foundPost);

                    console.log("Bosilgan ID:", id);
                    console.log("Topilgan post:", foundPost);
                }

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                    toast.error(error.message);
                }

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        window.scrollTo(0, 0);
        getData();

        return () => controller.abort();

    }, [id]);

    if (error) {
        return <h2>{error}</h2>;
    }

    if (loading || !post || String(post.id) !== id) {
        return <h2>Loading...</h2>;
    }

    return (
        <>
            <Info post={post} />
            <RelaThings currentPost={post} />
        </>
    );
}

export default PostDetails;
