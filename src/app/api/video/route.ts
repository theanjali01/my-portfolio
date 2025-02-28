import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const videoPath = path.join(process.cwd(), "src/private/videos/comingsoon.mp4");
    const stat = fs.statSync(videoPath);
    const fileStream = fs.createReadStream(videoPath);

    const readableStream = new ReadableStream({
      start(controller) {
        fileStream.on("data", (chunk) => controller.enqueue(chunk));
        fileStream.on("end", () => controller.close());
        fileStream.on("error", (err) => controller.error(err));
      },
    });

    return new Response(readableStream, {
      headers: {
        "Content-Type": "video/mp4",
        "Content-Length": stat.size.toString(),
        "Accept-Ranges": "bytes",
      },
    });
  } catch (_error) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    return NextResponse.json({ error: "Error fetching video" }, { status: 500 });
  }
}
