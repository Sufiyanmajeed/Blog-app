import posts from "./db";

export async function GET() {
  return Response.json(posts);
}
