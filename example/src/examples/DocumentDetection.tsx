import { PaintStyle, Skia, StrokeJoin } from '@shopify/react-native-skia';
import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import {
  OpenCV,
  ColorConversionCodes,
  MorphShapes,
  MorphTypes,
  RetrievalModes,
  ContourApproximationModes,
  PointVectorOfVectors,
  PointVector,
  Mat,
} from 'react-native-fast-opencv';
import {
  useCameraDevice,
  useCameraPermission,
} from 'react-native-vision-camera';
import { SkiaCamera } from 'react-native-vision-camera-skia';
import { useResizer, type GPUFrame } from 'react-native-vision-camera-resizer';
import {
  mapResizedPointToFrame,
  type FramePoint,
} from './utils/mapResizedPointToFrame';

const paint = Skia.Paint();
paint.setStyle(PaintStyle.Fill);
paint.setColor(Skia.Color('red'));
paint.setAlphaf(0.4);

const border = Skia.Paint();
border.setStyle(PaintStyle.Stroke);
border.setColor(Skia.Color('red'));
border.setStrokeWidth(5);
border.setStrokeJoin(StrokeJoin.Round);

const RESIZER_WIDTH = 180;
const RESIZER_HEIGHT = 320;
const RESIZER_SCALE_MODE = 'cover';

export function DocumentDetection() {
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
      style={StyleSheet.absoluteFill}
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
        const width = resized.width;
        const height = resized.height;

        const pixels = new Uint8Array(resized.getPixelBuffer());
        const source = Mat.createFromBuffer('uint8', height, width, 3, pixels);

        OpenCV.cvtColor(source, source, ColorConversionCodes.COLOR_BGR2GRAY);

        // Smooth out texture (wood grain, paper fibers) before edge detection.
        const blurSize = OpenCV.Size.create(5, 5);
        OpenCV.GaussianBlur(source, source, blurSize, 0);

        // Low thresholds so that low-contrast edges (white paper on a light
        // surface) are still found.
        OpenCV.Canny(source, source, 30, 90);

        // Close small gaps in the detected edges so the document outline
        // becomes one closed contour.
        const kernelSize = OpenCV.Size.create(5, 5);
        const structuringElement = OpenCV.getStructuringElement(
          MorphShapes.MORPH_RECT,
          kernelSize
        );
        OpenCV.morphologyEx(
          source,
          source,
          MorphTypes.MORPH_CLOSE,
          structuringElement
        );

        const contours = PointVectorOfVectors.create();

        OpenCV.findContours(
          source,
          contours,
          RetrievalModes.RETR_EXTERNAL,
          ContourApproximationModes.CHAIN_APPROX_SIMPLE
        );

        // Pick the biggest contour that can be approximated by a quadrilateral.
        let corners: FramePoint[] | undefined;
        let greatestArea = 0;

        for (let index = 0; index < contours.length; index++) {
          const contour = contours.get(index);
          const { value: area } = OpenCV.contourArea(contour, false);

          if (area > 2000 && area > greatestArea) {
            const peri = OpenCV.arcLength(contour, true);
            const approx = PointVector.create();

            OpenCV.approxPolyDP(contour, approx, 0.02 * peri.value, true);

            if (approx.length === 4) {
              // Map the corners to the Frame's coordinate space (the one
              // used by the `render` canvas).
              corners = approx
                .getAll()
                .map((p) =>
                  mapResizedPointToFrame(
                    { x: p.x, y: p.y },
                    frame,
                    width,
                    height,
                    RESIZER_SCALE_MODE
                  )
                );
              greatestArea = area;
            }
            approx.release();
          }
          contour.release();
        }

        source.release();
        blurSize.release();
        kernelSize.release();
        structuringElement.release();
        contours.release();

        render(({ canvas, frameTexture }) => {
          canvas.drawImage(frameTexture, 0, 0);

          if (corners) {
            const [p0, p1, p2, p3] = corners as [
              FramePoint,
              FramePoint,
              FramePoint,
              FramePoint,
            ];
            const path = Skia.PathBuilder.Make()
              .moveTo(p0.x, p0.y)
              .lineTo(p1.x, p1.y)
              .lineTo(p2.x, p2.y)
              .lineTo(p3.x, p3.y)
              .close()
              .detach();

            canvas.drawPath(path, paint);
            canvas.drawPath(path, border);
          }
        });

        resized.dispose();
        frame.dispose();
      }}
    />
  );
}
