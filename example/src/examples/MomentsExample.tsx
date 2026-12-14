import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  ColorConversionCodes,
  DataTypes,
  LineTypes,
  Mat,
  OpenCV,
  Point,
  PointVector,
  Scalar,
  type Moments,
} from 'react-native-fast-opencv';

const CANVAS_SIZE = 320;

// Rectangle from (60, 80) to (260, 200): 200 x 120, centered at (160, 140).
const RECT_LEFT = 60;
const RECT_TOP = 80;
const RECT_RIGHT = 260;
const RECT_BOTTOM = 200;

interface MomentsSummary {
  area: number;
  centroidX: number;
  centroidY: number;
}

interface ExampleState {
  image: string;
  contour: MomentsSummary;
  raster: MomentsSummary;
  hu: number[];
}

const summarize = (moments: Moments): MomentsSummary => ({
  area: moments.m00,
  centroidX: moments.m10 / moments.m00,
  centroidY: moments.m01 / moments.m00,
});

function buildMomentsExample(): ExampleState {
  // Binary image with a filled rectangle.
  const mask = Mat.createFromBuffer(
    'uint8',
    CANVAS_SIZE,
    CANVAS_SIZE,
    1,
    new Uint8Array(CANVAS_SIZE * CANVAS_SIZE)
  );
  OpenCV.rectangle(
    mask,
    Point.create(RECT_LEFT, RECT_TOP),
    Point.create(RECT_RIGHT, RECT_BOTTOM),
    Scalar.create(255),
    LineTypes.FILLED,
    LineTypes.LINE_8
  );

  // The same rectangle described by its contour.
  const contour = PointVector.create();
  contour.push(Point.create(RECT_LEFT, RECT_TOP));
  contour.push(Point.create(RECT_RIGHT, RECT_TOP));
  contour.push(Point.create(RECT_RIGHT, RECT_BOTTOM));
  contour.push(Point.create(RECT_LEFT, RECT_BOTTOM));

  const contourMoments = OpenCV.moments(contour);
  const rasterMoments = OpenCV.moments(mask, true);
  const { value: hu } = OpenCV.HuMoments(contourMoments);

  const contourSummary = summarize(contourMoments);
  const rasterSummary = summarize(rasterMoments);

  // Draw the centroid on top of the shape.
  const image = Mat.create(0, 0, DataTypes.CV_8UC3);
  OpenCV.cvtColor(mask, image, ColorConversionCodes.COLOR_GRAY2BGR);
  OpenCV.circle(
    image,
    Point.create(
      Math.round(contourSummary.centroidX),
      Math.round(contourSummary.centroidY)
    ),
    6,
    Scalar.create(30, 30, 220),
    LineTypes.FILLED,
    LineTypes.LINE_AA
  );

  return {
    image: image.toBase64(),
    contour: contourSummary,
    raster: rasterSummary,
    hu,
  };
}

function SummaryView({
  title,
  summary,
}: {
  title: string;
  summary: MomentsSummary;
}) {
  return (
    <View style={styles.values}>
      <Text style={styles.heading}>{title}</Text>
      <Text style={styles.value}>area (m00): {summary.area.toFixed(1)}</Text>
      <Text style={styles.value}>
        centroid: ({summary.centroidX.toFixed(1)},{' '}
        {summary.centroidY.toFixed(1)})
      </Text>
    </View>
  );
}

export function MomentsExample() {
  const [example] = useState<ExampleState>(() => buildMomentsExample());

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: 'data:image/png;base64,' + example.image }}
        style={styles.image}
      />

      <SummaryView title="Contour moments" summary={example.contour} />
      <SummaryView
        title="Image moments (binaryImage = true)"
        summary={example.raster}
      />

      <View style={styles.values}>
        <Text style={styles.heading}>Hu invariants (contour)</Text>
        {example.hu.map((value, index) => (
          <Text key={index} style={styles.value}>
            h{index + 1}: {value.toExponential(4)}
          </Text>
        ))}
      </View>

      <Text style={styles.note}>
        The rectangle spans 200 x 120 px, so the contour area is 24000 and the
        centroid is (160, 140). Image moments count pixels, and the filled
        rectangle covers 201 x 121 = 24321 of them.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
    backgroundColor: 'white',
  },
  image: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    alignSelf: 'center',
  },
  values: {
    gap: 4,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  value: {
    color: 'black',
  },
  note: {
    color: '#444',
    lineHeight: 20,
  },
});
