import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  try {
    const videoPath = path.join(process.cwd(), "src/private/videos/comingsoon.mp4");

    if (!fs.existsSync(videoPath)) {
      return NextResponse.json({ error: "Video not found" }, { status: 404 });
    }

    const fileStream = fs.createReadStream(videoPath);

    return new Response(fileStream, {
      headers: {
        "Content-Type": "video/mp4",
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store",
        "Content-Disposition": "inline",
      },
    });
  } catch (error) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return NextResponse.json({ error: "Error streaming video" }, { status: 500 });
  }
}
