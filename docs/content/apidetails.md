# API Details

## Objects

The library provides an object-oriented API that maps to OpenCV structures. Each object has specific properties, methods, and static methods for creation.

### `Mat`

The core multidimensional array used to store images and matrices.

**Properties:**
- `type`: `ObjectType.Mat`
- `rows`: `number` (Read-only)
- `cols`: `number` (Read-only)

**Methods:**
- `release(): void` - Frees the memory allocated for the Mat.
- `toBase64(): string` - Returns a base64 encoded string of the Mat (default format: JPEG).
- `toBuffer(type: 'uint8' | 'uint16' | 'uint32' | 'int8' | 'int16' | 'int32' | 'float32' | 'float64')` - Converts the Mat to a TypedArray, returning `{ cols: number, rows: number, channels: number, buffer: TypedArray }`.
- `saveToFile(path: string): void` - Saves the Mat to the specified local file path.

**Static Methods:**
- `Mat.create(rows?: number, cols?: number, dataType?: DataTypes, data?: number[]): Mat`
- `Mat.createFromBase64(base64: string): Mat`
- `Mat.createFromBuffer(type: string, rows: number, cols: number, channels: number, buffer: TypedArray): Mat`
- `Mat.createFromVisionCameraFrameBuffer(rows: number, cols: number, channels: number, input: Uint8Array): Mat`

---

### `MatVector`

A vector (array) of `Mat` objects.

**Properties:**
- `type`: `ObjectType.MatVector`
- `length`: `number` (Read-only)

**Methods:**
- `release(): void` - Frees the memory allocated for the MatVector.
- `get(index: number): Mat` - Returns the `Mat` at the specified index.
- `push(item: Mat): void` - Adds a `Mat` to the vector.

**Static Methods:**
- `MatVector.create(): MatVector`

---

### `Point`

Represents a 2D point with integer coordinates.

**Properties:**
- `type`: `ObjectType.Point`
- `x`: `number`
- `y`: `number`

**Methods:**
- `release(): void` - Frees the memory allocated for the Point.

**Static Methods:**
- `Point.create(x: number, y: number): Point`

---

### `PointVector`

A vector of `Point` objects.

**Properties:**
- `type`: `ObjectType.PointVector`
- `length`: `number` (Read-only)

**Methods:**
- `release(): void` - Frees the memory allocated for the vector.
- `get(index: number): Point` - Returns the `Point` at the specified index.
- `push(item: Point): void` - Adds a `Point` to the vector.
- `getAll(): Point[]` - Returns a JS array of all points.

**Static Methods:**
- `PointVector.create(): PointVector`

---

### `Point2f`

Represents a 2D point with floating-point coordinates.

**Properties:**
- `type`: `ObjectType.Point2f`
- `x`: `number`
- `y`: `number`

**Methods:**
- `release(): void`

**Static Methods:**
- `Point2f.create(x: number, y: number): Point2f`

---

### `Point2fVector`

A vector of `Point2f` objects.

**Properties:**
- `type`: `ObjectType.Point2fVector`
- `length`: `number` (Read-only)

**Methods:**
- `release(): void`
- `get(index: number): Point2f`
- `push(item: Point2f): void`
- `getAll(): Point2f[]`

**Static Methods:**
- `Point2fVector.create(points?: Point2f[]): Point2fVector`

---

### `PointVectorOfVectors`

A vector of `PointVector` objects. Typically used for holding contours.

**Properties:**
- `type`: `ObjectType.PointVectorOfVectors`
- `length`: `number` (Read-only)

**Methods:**
- `release(): void`
- `get(index: number): PointVector`
- `push(item: PointVector): void`
- `getAll(): PointVector[]`

**Static Methods:**
- `PointVectorOfVectors.create(): PointVectorOfVectors`

---

### `Rect`

Represents a 2D rectangle.

**Properties:**
- `type`: `ObjectType.Rect`
- `x`: `number`
- `y`: `number`
- `width`: `number`
- `height`: `number`

**Methods:**
- `release(): void`

**Static Methods:**
- `Rect.create(x: number, y: number, width: number, height: number): Rect`

---

### `RectVector`

A vector of `Rect` objects.

**Properties:**
- `type`: `ObjectType.RectVector`
- `length`: `number` (Read-only)

**Methods:**
- `release(): void`
- `get(index: number): Rect`
- `push(item: Rect): void`
- `getAll(): Rect[]`

**Static Methods:**
- `RectVector.create(): RectVector`

---

### `Size`

Represents the size of an image or rectangle.

**Properties:**
- `type`: `ObjectType.Size`
- `width`: `number`
- `height`: `number`

**Methods:**
- `release(): void`

**Static Methods:**
- `Size.create(width: number, height: number): Size`

---

### `Vec3b`

Represents a 3-element vector, typically used for storing colors.

**Properties:**
- `type`: `ObjectType.Vec3b`
- `a`: `number`
- `b`: `number`
- `c`: `number`

**Methods:**
- `release(): void`

**Static Methods:**
- `Vec3b.create(): Vec3b`

---

### `Scalar`

Represents a 4-element vector, often used for representing colors (e.g. RGBA).

**Properties:**
- `type`: `ObjectType.Scalar`
- `a`: `number`
- `b`: `number`
- `c`: `number`
- `d`: `number`

**Methods:**
- `release(): void`

**Static Methods:**
- `Scalar.create(a: number, b?: number, c?: number, d?: number): Scalar`

---

### `RotatedRect`

Represents a rotated rectangle.

**Properties:**
- `type`: `ObjectType.RotatedRect`
- `x`: `number` - center x coordinate
- `y`: `number` - center y coordinate
- `width`: `number` - full width of the rotated rectangle
- `height`: `number` - full height of the rotated rectangle
- `angle`: `number` - rotation angle in degrees

**Methods:**
- `release(): void`

**Static Methods:**
- `RotatedRect.create(): RotatedRect`

---

### `TermCriteria`

Defines termination criteria for iterative algorithms.

**Properties:**
- `type`: `ObjectType.TermCriteria`
- `maxCount`: `number`
- `epsilon`: `number`

**Methods:**
- `release(): void`

**Static Methods:**
- `TermCriteria.create(termCriteriaType: TermCriteriaType, maxCount: number, epsilon: number): TermCriteria`

---

### `CLAHE`

Contrast Limited Adaptive Histogram Equalization for grayscale images. Create an instance with `OpenCV.createCLAHE(clipLimit: number, tileGridSize: Size): CLAHE`.

**Properties:**

- `type`: `ObjectType.CLAHE`

**Methods:**

- `apply(src: Mat, dst: Mat): void` - Processes a single-channel `CV_8UC1` or `CV_16UC1` image into `dst`.
- `getClipLimit(): number` - Get contrast limit threshold.
- `setClipLimit(clipLimit: number): void` - Set contrast limit threshold.
- `getTilesGridSize(): Size` - Get tile grid `Size`.
- `setTilesGridSize(tileGridSize: Size): void` - Set tile grid `Size`.
- `collectGarbage(): void` - Free cached working buffers, keep instance and settings.
- `release(): void`

---

### `LineSegmentDetector`

Detects line segments in grayscale images. Create an instance with `OpenCV.createLineSegmentDetector()` or pass optional detector settings.

**Properties:**

- `type`: `ObjectType.LineSegmentDetector`

**Methods:**

- `detect(image: Mat, lines: Mat, width?: Mat, prec?: Mat, nfa?: Mat): void` - Detects lines in a `CV_8UC1` image. `lines` receives a `CV_32FC4` matrix of `(x1, y1, x2, y2)` endpoints. Optional matrices receive widths, precisions, and false-alarm scores. `nfa` is only computed with `LSD_REFINE_ADV`.
- `drawSegments(image: Mat, lines: Mat): void` - Draws red lines onto the image in place. Accepts 1- or 3-channel images and converts grayscale images to BGR.
- `compareSegments(size: Size, lines1: Mat, lines2: Mat, image?: Mat): number` - Returns the number of mismatching pixels. An optional 3-channel image receives the comparison overlay.
- `release(): void`

---

### `ORB`

An ORB (Oriented FAST and Rotated BRIEF) feature detector. Created by `OpenCV.ORB_create(...)` and passed to `OpenCV.detectAndCompute`. It is an opaque handle with no readable properties.

**Properties:**
- `type`: `ObjectType.ORB`

**Methods:**
- `release(): void`

> There is no `ORB.create()` static method — use the `OpenCV.ORB_create(...)` function instead.

---

### `BFMatcher`

A brute-force descriptor matcher. Created by `OpenCV.BFMatcher_create(...)` and passed to `OpenCV.matchBF` / `OpenCV.knnMatchBF`. It is an opaque handle with no readable properties.

**Properties:**
- `type`: `ObjectType.BFMatcher`

**Methods:**
- `release(): void`

> There is no `BFMatcher.create()` static method — use the `OpenCV.BFMatcher_create(...)` function instead.

---

### `KeyPointVector`

A vector of keypoints returned by `OpenCV.detectAndCompute`. A keypoint is exposed as plain JS data: `{ x, y, size, angle, response, octave, classId }`.

**Properties:**
- `type`: `ObjectType.KeyPointVector`
- `length`: `number` (Read-only)

**Methods:**
- `release(): void`
- `get(index: number): KeyPoint` - Returns the keypoint at the given index.
- `toArray(): KeyPoint[]` - Returns all keypoints as a plain array.

---

### `DMatchVector`

A vector of descriptor matches returned by `OpenCV.matchBF`. A match is exposed as plain JS data: `{ queryIdx, trainIdx, imgIdx, distance }`.

**Properties:**
- `type`: `ObjectType.DMatchVector`
- `length`: `number` (Read-only)

**Methods:**
- `release(): void`
- `get(index: number): DMatch` - Returns the match at the given index.
- `toArray(): DMatch[]` - Returns all matches as a plain array.

---

### `DMatchVectorVector`

A vector of vectors of descriptor matches returned by `OpenCV.knnMatchBF`. `get(i)` returns the array of the k best matches for the i-th query descriptor.

**Properties:**
- `type`: `ObjectType.DMatchVectorVector`
- `length`: `number` (Read-only)

**Methods:**
- `release(): void`
- `get(index: number): DMatch[]` - Returns the k best matches for the given query index.
- `toArray(): DMatch[][]` - Returns all match groups as a plain nested array.

---

### `Moments`

Moments of a shape up to the third order, returned by `OpenCV.moments`. It is a plain JavaScript object, not a Host object, so it does not need to be released.

**Properties:**
- `m00`, `m10`, `m01`, `m20`, `m11`, `m02`, `m30`, `m21`, `m12`, `m03`: `number` - Spatial moments. `m00` is the area, and the centroid is `(m10 / m00, m01 / m00)`.
- `mu20`, `mu11`, `mu02`, `mu30`, `mu21`, `mu12`, `mu03`: `number` - Central moments.
- `nu20`, `nu11`, `nu02`, `nu30`, `nu21`, `nu12`, `nu03`: `number` - Normalized central moments.

---

## OpenCV Module

### General Functions

Functions from the OpenCV library are directly attached to the exported `OpenCV` instance. Instead of the previous generic `invoke()` method, you call functions directly with type-safety.

```typescript
import { OpenCV } from 'react-native-fast-opencv';

const src1 = Mat.create();
const src2 = Mat.create();
const dst = Mat.create();

// Direct invocation of OpenCV function
OpenCV.absdiff(src1, src2, dst);

// ...
src1.release();
src2.release();
dst.release();
```

For a full list of available OpenCV functions, refer to the [Available OpenCV Functions](./availablefunctions.md) section.
