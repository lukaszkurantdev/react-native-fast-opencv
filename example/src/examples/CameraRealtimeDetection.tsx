import { PaintStyle, Skia } from '@shopify/react-native-skia';
import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import {
  OpenCV,
  DataTypes,
  Mat,
  ColorConversionCodes,
  RetrievalModes,
  ContourApproximationModes,
  Scalar,
  MatVector,
} from 'react-native-fast-opencv';
import {
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import { SkiaCamera } from 'react-native-vision-camera-skia';
import { useResizer, type GPUFrame } from 'react-native-vision-camera-resizer';
import { mapResizedPointToFrame } from './utils/mapResizedPointToFrame';

const paint = Skia.Paint();
paint.setStyle(PaintStyle.Fill);
paint.setColor(Skia.Color('red'));

// The resizer rotates the Frame upright, so in a portrait app the output
// should be portrait too - otherwise most of it would be black bars.
const RESIZER_WIDTH = 180;
const RESIZER_HEIGHT = 320;
const RESIZER_SCALE_MODE = 'contain';

export function CameraRealtimeDetection() {
  const device = useCameraDevice('back');
  const { hasPermission, requestPermission } = useCameraPermission();

  const { resizer } = useResizer({
    width: RESIZER_WIDTH,
    height: RESIZER_HEIGHT,
    channelOrder: 'bgr',
    dataType: 'uint8',
    pixelLayout: 'interleaved',
    scaleMode: RESIZER_SCALE_MODE,
  });

  useEffect(() => {
    requestPermission();
  }, [requestPermission]);

  if (!hasPermission) {
    return <Text>No permission</Text>;
  }

  if (device == null) {
    return <Text>No device</Text>;
  }

  return (
    <SkiaCamera
      style={styles.container}
      device={device}
      isActive={true}
      orientationSource="interface"
      onFrame={(frame, render) => {
        'worklet';

        if (resizer == null) {
          frame.dispose();
          return;
        }

        const resized = resizer.resize(frame) as GPUFrame;
        // The Mat has to match the resizer output exactly, otherwise
        // `createFromBuffer` throws (buffer size mismatch) on every frame.
        const width = resized.width;
        const height = resized.height;

        const pixels = new Uint8Array(resized.getPixelBuffer());
        const src = Mat.createFromBuffer('uint8', height, width, 3, pixels);
        const dst = Mat.create(0, 0, DataTypes.CV_8U);

        const lowerBound = Scalar.create(30, 60, 60);
        const upperBound = Scalar.create(50, 255, 255);
        OpenCV.cvtColor(src, dst, ColorConversionCodes.COLOR_BGR2HSV);
        OpenCV.inRange(dst, lowerBound, upperBound, dst);

        const contours = MatVector.create();
        OpenCV.findContours(
          dst,
          contours,
          RetrievalModes.RETR_TREE,
          ContourApproximationModes.CHAIN_APPROX_SIMPLE
        );

        const contoursCount = contours.length;
        // Rectangles in the Frame's coordinate space (the one used by the
        // `render` canvas).
        const rectangles: { x: number; y: number; w: number; h: number }[] = [];

        for (let i = 0; i < contoursCount; i++) {
          const contour = contours.get(i);
          const { value: area } = OpenCV.contourArea(contour, false);

          if (area > 3000) {
            const rect = OpenCV.boundingRect(contour);
            const a = mapResizedPointToFrame(
              { x: rect.x, y: rect.y },
              frame,
              width,
              height,
              RESIZER_SCALE_MODE
            );
            const b = mapResizedPointToFrame(
              { x: rect.x + rect.width, y: rect.y + rect.height },
              frame,
              width,
              height,
              RESIZER_SCALE_MODE
            );
            rectangles.push({
              x: Math.min(a.x, b.x),
              y: Math.min(a.y, b.y),
              w: Math.abs(a.x - b.x),
              h: Math.abs(a.y - b.y),
            });
            rect.release();
          }
          contour.release();
        }

        src.release();
        dst.release();
        lowerBound.release();
        upperBound.release();
        contours.release();

        render(({ canvas, frameTexture }) => {
          canvas.drawImage(frameTexture, 0, 0);

          for (const rect of rectangles) {
            canvas.drawRect(
              { x: rect.x, y: rect.y, width: rect.w, height: rect.h },
              paint
            );
          }
        });

        resized.dispose();
        frame.dispose();
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
