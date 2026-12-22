import "server-only";

export async function validateContentImage(
  file: File,
  maximumBytes = 5 * 1024 * 1024
) {
  if (file.size <= 0 || file.size > maximumBytes) {
    throw new Error("Choose an image within the allowed upload size.");
  }

  const bytes = new Uint8Array(
    await file.slice(0, 12).arrayBuffer()
  );

  const jpeg =
    bytes.length >= 3 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff;

  const png =
    bytes.length >= 8 &&
    [137, 80, 78, 71, 13, 10, 26, 10].every(
      (value, index) => bytes[index] === value
    );

  const webp =
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";

  if (file.type === "image/jpeg" && jpeg) return "jpg";
  if (file.type === "image/png" && png) return "png";
  if (file.type === "image/webp" && webp) return "webp";

  throw new Error("Choose a valid JPG, PNG or WEBP image.");
}
