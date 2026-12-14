![React Native Fast OpenCV](./docs/public/react-native-fast-opencv/images/title-banner.svg)

A powerful port of **OpenCV** for React Native.

- 🔥 Powered by JSI
- 🏎️ Uses OpenCV C++ API
- 🪽 Easy usage, without manual configuration
- 📸 Easy [VisionCamera](https://github.com/mrousavy/react-native-vision-camera) integration
- 🧵 Works with [react-native-worklets](https://docs.swmansion.com/react-native-worklets/) – run OpenCV off the JS thread and inside VisionCamera frame processors
- ⛓️‍💥 It can also be used on its own without integration

### Motivation

OpenCV is a popular library for image processing, but quite tricky when it comes to its integration and use in React Native applications. My main goal is to enable simple operations directly from JavaScript code.

Currently, there is a port of the OpenCV library but due to the change in standards when developing React Native applications, I decided to create a new library using an API in C++ that will allow for simpler integration, better performance and readability when used in code.

### Installation

The method of installation is described [here](https://lukaszkurantdev.github.io/react-native-fast-opencv/installation).

### State of development

> Version V1 (July 2026) supports only the new architecture (tested only on React Native versions 0.85 and later).

Upgrading from 0.4.X? The API changed significantly in V1 — see the [migration guide](https://lukaszkurantdev.github.io/react-native-fast-opencv/migration).

Due to the size of the OpenCV library, this port currently only supports selected objects and functions. However, development is simple enough to only require the addition of specific code in C++ using the functionality.

List of available functions are available [here](https://lukaszkurantdev.github.io/react-native-fast-opencv/availablefunctions).

---

### Credits
Special thanks to:
- The creators of the [Vision Camera](https://github.com/mrousavy/react-native-vision-camera), [WorkletsCore](https://github.com/margelo/react-native-worklets-core) and [FastTFLite](https://github.com/mrousavy/react-native-fast-tflite) libraries, especially Marc Rousavy - thanks for the amazing libraries.
- The [Software Mansion](https://swmansion.com) team for [react-native-worklets](https://github.com/software-mansion/react-native-reanimated/tree/main/packages/react-native-worklets), which powers multithreading in this library's integrations.
- Creator of the [react-native-opencv3](https://github.com/adamgf/react-native-opencv3) library (Adam G. Freeman) - your library was an important starting point for creating my port.
- Creator of the [TS definition for OpenCV](https://github.com/peteruhnak/opencv-ts) (Peter Uhnak) - the library was an important support for this port.



### License
MIT © 2024-2026 Lukasz Kurant

