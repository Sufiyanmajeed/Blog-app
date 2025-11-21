"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import "./post.css";

export default function BlogPostPage() {
  const params = useParams();
  const postId = params?.id;

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!postId) return;

    const fetchData = async () => {
      setLoading(true);
      setError("");

      let localPost = null;
      let foundPost = false;
      if (typeof window !== "undefined") {
        try {
          const stored = localStorage.getItem("postData");
          if (stored) {
            const parsed = JSON.parse(stored);
            localPost = parsed.find(
              (item) => item.id.toString() === postId.toString()
            );
          }
        } catch (storageError) {
          console.error("Unable to read stored posts", storageError);
        }
      }

      if (!ignore && localPost) {
        setPost(localPost);
        foundPost = true;
      }

      try {
        const [postRes, commentsRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`),
          fetch(
            `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
          ),
        ]);

        if (ignore) return;

        if (postRes.ok) {
          const remotePost = await postRes.json();
          if (remotePost && Object.keys(remotePost).length > 0) {
            foundPost = true;
            setPost((prev) => prev ?? remotePost);
          }
        }

        if (commentsRes.ok) {
          const remoteComments = await commentsRes.json();
          setComments(remoteComments);
        } else {
          setComments([]);
        }

        if (!foundPost) {
          setError("Post not found.");
        }
      } catch (apiError) {
        console.error("Unable to fetch post details", apiError);
        if (!ignore) {
          if (!foundPost) {
            setError("Unable to load post.");
          }
          setComments([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [postId]);

  if (loading) {
    return (
      <div className="postPage">
        <div className="postCard">
          <p>Loading post...</p>
        </div>
      </div>
    );
  }

  if (error && !post) {
    return (
      <div className="postPage">
        <div className="postCard">
          <p>{error}</p>
          <Link className="backLink" href="/">
            Back to posts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="postPage">
      {post && (
        <article className="postCard">
          <p className="postId">Post #{post.id}</p>
          <h2 className="postTitle">{post.title}</h2>
          <p className="postBody">{post.body}</p>
          <div className="postMeta">
            <span>
              User:{" "}
              {post.userEmail || post.userId
                ? post.userEmail || `User ${post.userId}`
                : "Unknown"}
            </span>
            {post.createdAt && (
              <span>Created: {new Date(post.createdAt).toLocaleString()}</span>
            )}
          </div>
        </article>
      )}

      <section className="commentsCard">
        <div className="commentsHeader">
          <h3>Comments</h3>
          <span>{comments.length}</span>
        </div>
        {comments.length === 0 ? (
          <p className="emptyState">No comments </p>
        ) : (
          <ul className="commentsList">
            {comments.map((comment) => (
              <li key={comment.id} className="commentItem">
                <p className="commentName">{comment.name}</p>
                <p className="commentEmail">{comment.email}</p>
                <p className="commentBody">{comment.body}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Link className="backLink" href="/">
        Back to posts
      </Link>
    </div>
  );
}
