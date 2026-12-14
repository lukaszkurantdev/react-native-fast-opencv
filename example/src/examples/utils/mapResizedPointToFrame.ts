import type { Frame } from 'react-native-vision-camera';
import type { ScaleMode } from 'react-native-vision-camera-resizer';

export type FramePoint = { x: number; y: number };

const orientationToDegrees = (orientation: Frame['orientation']) => {
  'worklet';
  switch (orientation) {
    case 'right':
      return 90;
    case 'down':
      return 180;
    case 'left':
      return 270;
    default:
      return 0;
  }
};

export function mapResizedPointToFrame(
  point: FramePoint,
  frame: Pick<Frame, 'width' | 'height' | 'orientation' | 'isMirrored'>,
  resizedWidth: number,
  resizedHeight: number,
  scaleMode: ScaleMode
): FramePoint {
  'worklet';
  const rotation = orientationToDegrees(frame.orientation);
  const isSideways = rotation === 90 || rotation === 270;

  const sourceWidth = isSideways ? frame.height : frame.width;
  const sourceHeight = isSideways ? frame.width : frame.height;

  let cx: number;
  let cy: number;
  if (scaleMode === 'stretch') {
    cx = point.x / resizedWidth;
    cy = point.y / resizedHeight;
  } else {
    const scaleX = resizedWidth / sourceWidth;
    const scaleY = resizedHeight / sourceHeight;
    const scale =
      scaleMode === 'cover'
        ? Math.max(scaleX, scaleY)
        : Math.min(scaleX, scaleY);
    const renderedWidth = sourceWidth * scale;
    const renderedHeight = sourceHeight * scale;
    const offsetX = (resizedWidth - renderedWidth) / 2;
    const offsetY = (resizedHeight - renderedHeight) / 2;
    cx = (point.x - offsetX) / renderedWidth;
    cy = (point.y - offsetY) / renderedHeight;
  }

  const inverseRotation = (360 - rotation) % 360;
  let bx = cx;
  let by = cy;
  if (inverseRotation === 90) {
    bx = 1 - cy;
    by = cx;
  } else if (inverseRotation === 180) {
    bx = 1 - cx;
    by = 1 - cy;
  } else if (inverseRotation === 270) {
    bx = cy;
    by = 1 - cx;
  }

  if (frame.isMirrored) {
    bx = 1 - bx;
  }

  return { x: bx * frame.width, y: by * frame.height };
}
