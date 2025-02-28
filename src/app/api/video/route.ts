import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const videoPath = path.join(process.cwd(), "src/private/videos/comingsoon.mp4");

    if (!fs.existsSync(videoPath)) {
      return NextResponse.json({ error: "Video not found" }, { status: 404 });
    }

    const fileStream = fs.createReadStream(videoPath);
    const stat = fs.statSync(videoPath);

    // Return a Response with the ReadableStream as the body
    return new Response(fileStream, {
      headers: {
        "Content-Type": "video/mp4",
        "Content-Length": stat.size.toString(),
        "Accept-Ranges": "bytes",
      },
    });
  } catch (error) {
    console.error("Error serving video:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
