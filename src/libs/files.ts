export function getFiles(filesPath: string | null | undefined): File[] {
  if (!filesPath) {
    return [];
  }

  const isImage = filesPath.endsWith(".png") || filesPath.endsWith(".jpg");
  if (!isImage) {
    return [];
  }

  const fileName = filesPath.split("/").pop() || filesPath;

  return [new File(["content"], fileName, { type: "" })];
}

export async function getReceipt(filePath: string | null): Promise<File[]> {
  if (!filePath) {
    return [];
  }

  // Mock: return empty array for receipt files
  return [];
}
