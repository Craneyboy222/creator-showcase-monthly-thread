/* Image utilities */
import sharp from 'sharp';

export async function resizeImage(buffer: Buffer, width: number, height: number): Promise<Buffer> {
  try {
    const resizedImage = await sharp(buffer)
      .resize(width, height)
      .toBuffer();
    return resizedImage;
  } catch (error) {
    console.error('Error resizing image:', error);
    throw new Error('Image resizing failed');
  }
}

export async function convertImageFormat(buffer: Buffer, format: 'jpeg' | 'png' | 'webp'): Promise<Buffer> {
  try {
    const convertedImage = await sharp(buffer)
      .toFormat(format)
      .toBuffer();
    return convertedImage;
  } catch (error) {
    console.error('Error converting image format:', error);
    throw new Error('Image format conversion failed');
  }
}