import * as ImageManipulator from "expo-image-manipulator";

/**
 * Process a captured photo: resize to 300px width and compress to minimal JPEG quality.
 * Returns a base64 string (~10-30KB).
 */
export async function processPhoto(uri: string): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 300 } }],
    {
      compress: 0.3,
      format: ImageManipulator.SaveFormat.JPEG,
      base64: true,
    }
  );
  return result.base64!;
}
