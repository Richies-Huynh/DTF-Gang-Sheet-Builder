export function imageHasTransparency(image) {
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth || image.width;
  canvas.height = image.naturalHeight || image.height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return true;
  context.drawImage(image, 0, 0);
  const data = context.getImageData(0, 0, canvas.width, canvas.height).data;

  for (let index = 3; index < data.length; index += 4) {
    if (data[index] < 255) return true;
  }
  return false;
}

/**
 * Returns the share of non-transparent pixels as a value between 0 and 1.
 * An alphaAreaRatio of 1 means the image has no transparency at all.
 */
export function calculateAlphaRatio(image) {
  const width = image.naturalWidth || image.width;
  const height = image.naturalHeight || image.height;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return 1;

  context.drawImage(image, 0, 0);
  const data = context.getImageData(0, 0, width, height).data;

  let alphaPixels = 0;
  const totalPixels = width * height;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 0) alphaPixels++;
  }

  return totalPixels > 0 ? alphaPixels / totalPixels : 1;
}

/**
 * Finds the smallest bounding box where alpha > threshold.
 * Returns { top, left, bottom, right } or null if no pixel was found.
 */
export function findAlphaBoundingBox(image, threshold = 0) {
  const width = image.naturalWidth || image.width;
  const height = image.naturalHeight || image.height;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return null;

  context.drawImage(image, 0, 0);
  const imageData = context.getImageData(0, 0, width, height);
  const data = imageData.data;

  let top = height;
  let left = width;
  let bottom = 0;
  let right = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;
      if (data[index + 3] > threshold) {
        if (y < top) top = y;
        if (y > bottom) bottom = y;
        if (x < left) left = x;
        if (x > right) right = x;
      }
    }
  }

  if (top >= bottom || left >= right) return null;
  return { top, left, bottom, right };
}

/**
 * Trims transparent edges and returns an object with:
 * { dataUrl, width, height, originalWidth, originalHeight }
 * The optional padding parameter adds pixels around the bounding box.
 */
export function trimTransparency(image, threshold = 0, padding = 0) {
  const box = findAlphaBoundingBox(image, threshold);
  if (!box) {
    // Fully transparent image — return the original
    return {
      dataUrl: image.src,
      width: image.naturalWidth || image.width,
      height: image.naturalHeight || image.height,
      originalWidth: image.naturalWidth || image.width,
      originalHeight: image.naturalHeight || image.height,
    };
  }

  const cropX = Math.max(0, box.left - padding);
  const cropY = Math.max(0, box.top - padding);
  const cropWidth = Math.min(image.width - box.right, padding) + (box.right - box.left);
  const cropHeight = Math.min(image.height - box.bottom, padding) + (box.bottom - box.top);

  const canvas = document.createElement('canvas');
  canvas.width = cropWidth;
  canvas.height = cropHeight;
  const context = canvas.getContext('2d');
  if (!context) {
    return {
      dataUrl: image.src,
      width: image.naturalWidth || image.width,
      height: image.naturalHeight || image.height,
      originalWidth: image.naturalWidth || image.width,
      originalHeight: image.naturalHeight || image.height,
    };
  }

  context.drawImage(image, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);

  return {
    dataUrl: canvas.toDataURL('image/png'),
    width: cropWidth,
    height: cropHeight,
    originalWidth: image.naturalWidth || image.width,
    originalHeight: image.naturalHeight || image.height,
  };
}
