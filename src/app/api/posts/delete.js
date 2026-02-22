import posts from "./db";

export async function DELETE(req) {
  const { id, userEmail } = await req.json();

  const post = posts.find((p) => p.id === id);

  if (!post) return Response.json({ error: "Post not found" }, { status: 404 });

  if (post.userEmail !== userEmail)
    return Response.json({ error: "Not allowed" }, { status: 403 });

  const filtered = posts.filter((p) => p.id !== id);
  posts.length = 0;
  posts.push(...filtered);

  return Response.json({ message: "Deleted" });
}
