import posts from "./db";

export async function POST(req) {
  const { title, body, userEmail } = await req.json();

  if (!userEmail) {
    return Response.json({ error: "Not authorized" }, { status: 401 });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    body,
    userEmail,
  };

  posts.push(newPost);

  return Response.json(newPost);
}
