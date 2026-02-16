import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string }> }
) {
  try {
    const { clientSlug } = await params;

    // Read posts.json from public directory
    const postsPath = path.join(process.cwd(), "public", "post-thumbnails", "posts.json");

    if (!fs.existsSync(postsPath)) {
      return NextResponse.json({ posts: [] });
    }

    const postsData = fs.readFileSync(postsPath, "utf-8");
    const posts = JSON.parse(postsData);

    // Sort by timestamp (newest first)
    posts.sort((a: any, b: any) => b.timestamp - a.timestamp);

    return NextResponse.json({ posts });
  } catch (error: any) {
    console.error("Error fetching posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts", details: error.message },
      { status: 500 }
    );
  }
}
