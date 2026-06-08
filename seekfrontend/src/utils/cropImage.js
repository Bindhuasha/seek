export const getCroppedImg = async (imageSrc, pixelCrop) => {
  const image = await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (error) => reject(error);
    img.src = imageSrc;
  });

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  // To allow high quality but prevent localStorage crashes (5MB limit),
  // we cap the maximum dimension at 1000px.
  const MAX_SIZE = 1000;
  let finalWidth = pixelCrop.width;
  let finalHeight = pixelCrop.height;

  if (finalWidth > MAX_SIZE || finalHeight > MAX_SIZE) {
    const ratio = Math.min(MAX_SIZE / finalWidth, MAX_SIZE / finalHeight);
    finalWidth *= ratio;
    finalHeight *= ratio;
  }

  canvas.width = finalWidth;
  canvas.height = finalHeight;

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    finalWidth,
    finalHeight
  );

  // Return a high quality JPEG
  return canvas.toDataURL('image/jpeg', 0.95);
};
