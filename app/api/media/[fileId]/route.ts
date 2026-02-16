import { NextRequest } from "next/server";
import { GoogleDriveService } from "@/services/google-drive";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ fileId: string }> }
) {
  try {
    const { fileId } = await params;
    const driveService = new GoogleDriveService();

    // Get file metadata
    const file = await driveService["drive"].files.get({
      fileId: fileId,
      fields: "mimeType, size",
    });

    const mimeType = file.data.mimeType || "application/octet-stream";
    const fileSize = parseInt(file.data.size || "0");

    // Check if range request
    const range = request.headers.get("range");

    if (range && fileSize > 0) {
      // Parse range header (format: "bytes=start-end")
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunkSize = end - start + 1;

      // Get partial content from Google Drive
      const response = await driveService["drive"].files.get(
        {
          fileId: fileId,
          alt: "media",
        },
        {
          responseType: "stream",
          headers: {
            Range: `bytes=${start}-${end}`,
          },
        }
      );

      // Stream directly to client
      const stream = response.data;

      return new Response(stream as any, {
        status: 206,
        headers: {
          "Content-Type": mimeType,
          "Content-Length": chunkSize.toString(),
          "Content-Range": `bytes ${start}-${end}/${fileSize}`,
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    // No range request - stream full file
    const response = await driveService["drive"].files.get(
      {
        fileId: fileId,
        alt: "media",
      },
      { responseType: "stream" }
    );

    // Stream directly to client
    const stream = response.data;

    return new Response(stream as any, {
      headers: {
        "Content-Type": mimeType,
        "Content-Length": fileSize.toString(),
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error: any) {
    console.error("Error fetching media:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch media" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
