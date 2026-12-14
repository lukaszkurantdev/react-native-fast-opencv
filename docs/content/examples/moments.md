# Image moments

Image moments describe the shape of a contour or of a binary image. The most common uses are the area (`m00`), the centroid (`m10 / m00`, `m01 / m00`) and the Hu invariants, which stay the same when the shape is moved, scaled or rotated, so they are useful for comparing shapes.

Open **Image Moments** in the example app to see the values for a 200 x 120 px rectangle.

### Centroid of a contour

`OpenCV.moments` accepts a contour (`Mat` or `PointVector`), for example one returned by `findContours`. The result is a plain object, so there is nothing to release.

```ts
import { OpenCV, Point, PointVector } from 'react-native-fast-opencv';

const contour = PointVector.create();
contour.push(Point.create(60, 80));
contour.push(Point.create(260, 80));
contour.push(Point.create(260, 200));
contour.push(Point.create(60, 200));

const moments = OpenCV.moments(contour);

const area = moments.m00; // 24000
const centroid = {
  x: moments.m10 / moments.m00, // 160
  y: moments.m01 / moments.m00, // 140
};
```

### Moments of a binary image

For a single-channel image, pass `binaryImage = true` to treat every non-zero pixel as `1`. Image moments count pixels, so a filled rectangle drawn from (60, 80) to (260, 200) has an area of 201 x 121 = 24321.

```ts
const imageMoments = OpenCV.moments(mask, true);
```

### Hu invariants

```ts
const { value: hu } = OpenCV.HuMoments(moments);
// hu is an array of 7 numbers
```
