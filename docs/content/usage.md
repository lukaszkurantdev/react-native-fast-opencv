# Usage

## Objects

The library currently supports the following OpenCV objects: **Mat, MatVector, Point, Point Vector, Point Vector of Vectors, Rect, RectVector, Size, Scalar, TermCriteria and RotatedRect.**

> A vector is simply an array in which individual objects are held.

### Object creation

To create an object, execute the static `.create` function available on its corresponding class.

```js
import { Point } from 'react-native-fast-opencv';

const point = Point.create(1, 2); // x, y
```

A detailed list of properties and methods for each object type is available [here](./apidetails.md).

#### Mat creation from Base64 image

To create a Mat object with image data, you can use a function that creates it from a Base64 image. 

```js
import { Mat } from 'react-native-fast-opencv';

const mat = Mat.createFromBase64(base64string);
```

To convert an image, such as from a gallery, you can use the [react-native-image-picker](https://github.com/react-native-image-picker/react-native-image-picker) library with selected `includeBase64` option.

#### Mat creation from Vision Camera Frame

To process real-time frames from [VisionCamera](https://react-native-vision-camera.com) 5, scale and convert each frame with [react-native-vision-camera-resizer](https://www.npmjs.com/package/react-native-vision-camera-resizer) and create a Mat from its pixel buffer inside the frame output worklet:

```js
import { Camera, useCameraDevice, useFrameOutput } from 'react-native-vision-camera';
import { useResizer } from 'react-native-vision-camera-resizer';
import { Mat } from 'react-native-fast-opencv';

const WIDTH = 320;
const HEIGHT = 180;

// ...

const device = useCameraDevice('back');

const { resizer } = useResizer({
  width: WIDTH,
  height: HEIGHT,
  channelOrder: 'bgr',
  dataType: 'uint8',
  pixelLayout: 'interleaved',
  scaleMode: 'contain',
});

const frameOutput = useFrameOutput({
  onFrame(frame) {
    'worklet';
    if (resizer != null) {
      const resized = resizer.resize(frame);
      const pixels = new Uint8Array(resized.getPixelBuffer());
      const mat = Mat.createFromBuffer('uint8', HEIGHT, WIDTH, 3, pixels);

      // calculations ...

      mat.release(); // optional, but recommended in a frame processor: releasing eagerly avoids memory spikes at high frame rates.
      resized.dispose();
    }
    frame.dispose();
  },
});

return <Camera style={{ flex: 1 }} device={device} isActive={true} outputs={[frameOutput]} />;
```

Scaling the frame down before processing keeps the frame processor fast. To draw the results on top of the camera preview, you can use [react-native-vision-camera-skia](https://www.npmjs.com/package/react-native-vision-camera-skia) - see the [real-time detection example](./examples/realtimedetection.md).

### Get object from vector

In some cases, you will need to pull a specific object from a vector, for example, a Mat object from MatVector. To get to it, use the `get` method:

```js
const object = vector.get(3); // gets the 4th item
```

### Accessing Object Data in JS

Since the data is stored in memory and managed by C++, the API provides helper methods to access the data.

```js
const point = Point.create(10, 20);
console.log(point.x, point.y);

// For Mats:
const mat = Mat.createFromBase64(photo.base64);
const base64Data = mat.toBase64(); // Returns standard string
const buffer = mat.toBuffer('uint8'); // Returns a JS TypedArray

mat.release();
point.release();
```

## Functions

Not all OpenCV features are currently available and ready for use. You can find how the function works on the official [OpenCV](https://opencv.org) website. The naming is consistent - all functions work in the same way as in the C++ version.

### Invocation

Functions are exposed directly on the exported `OpenCV` object. Example:

```js
import { OpenCV, ColorConversionCodes } from 'react-native-fast-opencv';

OpenCV.cvtColor(srcMat, dstMat, ColorConversionCodes.COLOR_BGR2HSV);
```

To check the list of available features, take a look [here](./availablefunctions.md). 

## Calculations from separated thread

Operations on images can be time-consuming, and the library works with synchronous functions, hence it is a good idea to move the execution of the operation to another thread, so as not to block the JavaScript thread. With [react-native-worklets](https://docs.swmansion.com/react-native-worklets/) you can create a separate worker runtime and run OpenCV calculations there. Installation is described [here](./installation/worklets.md).

#### Example

```js
import { useState } from 'react';
import { createWorkletRuntime, runOnRuntimeAsync } from 'react-native-worklets';
import { DataTypes, Mat } from 'react-native-fast-opencv';

// Create the runtime once, outside of the component.
const opencvRuntime = createWorkletRuntime({ name: 'opencv' });

// ...

const [base64, setBase64] = useState<string>('');

const processImage = async (photoBase64: string) => {
  const resultBase64 = await runOnRuntimeAsync(opencvRuntime, () => {
    'worklet';
    const src = Mat.createFromBase64(photoBase64);
    const dst = Mat.create(0, 0, DataTypes.CV_8U);

    // ... process image into dst

    // Objects are Host objects — their native memory is reclaimed
    // automatically by the garbage collector, so releasing is optional.
    // See "Memory Management" below.
    return dst.toBase64();
  });

  setBase64(resultBase64);
};
```

`runOnRuntimeAsync` runs the worklet on the worker runtime and returns a Promise with its result, so the value can be used directly on the JS thread.

## **Important**: Memory Management

OpenCV objects during execution are held in native memory on the C++ side. Each object is exposed to JavaScript as a Host object, so **memory is managed by the JavaScript garbage collector** — when a Host object goes out of scope and is collected, its underlying native resources are freed automatically. The size of the native buffers is reported to the runtime as external memory pressure, so the GC can schedule collections before memory piles up.

In normal usage you therefore **do not need to release objects manually**. However, you can still free resources eagerly using the `release` function:

```js
mat.release();
```

Calling `release` is **optional and recommended only for very heavy computations** — for example, when you allocate many large objects in a tight loop and cannot wait for the GC to reclaim them. In such cases releasing objects as soon as you no longer need them keeps peak memory usage low:

```js
const mat = Mat.createFromBase64(base64string);
// heavy calculations ...
mat.release(); // optional: free immediately instead of waiting for GC
```