# Vision Camera Integration

The library allows frames from frame processors to be easily converted into OpenCV objects. To install the library and its dependencies, follow these steps.


1. Add libraries. VisionCamera 5 is built on [Nitro Modules](https://nitro.margelo.com) and runs frame processors with [react-native-worklets](https://docs.swmansion.com/react-native-worklets/):

```
yarn add react-native-vision-camera react-native-nitro-modules react-native-nitro-image react-native-vision-camera-worklets react-native-worklets
```

To scale frames efficiently before passing them to OpenCV, also add [react-native-vision-camera-resizer](https://www.npmjs.com/package/react-native-vision-camera-resizer):

```
yarn add react-native-vision-camera-resizer
```

And then:

```
cd ios && pod install
```

2. Update `Info.plist` and add the following lines inside the `<dict>` tag:

```
<key>NSCameraUsageDescription</key>
<string>$(PRODUCT_NAME) needs access to your Camera.</string>
```

3. Update `AndroidManifest.xml` and add the following line inside the `<manifest>` tag:

```
<uses-permission android:name="android.permission.CAMERA" />
```

4. Add the babel plugin to your `babel.config.js` (it has to be listed last):

```
module.exports = {
  plugins: [
    // ...
    'react-native-worklets/plugin',
  ],
  // ...
};
```

5. Restart Metro with clean cache:

```
yarn start --reset-cache
```

You can find a detailed description of the installation process [here](https://react-native-vision-camera.com/docs/guides).


### Usage

The methods of use are [here](../usage#mat-creation-from-vision-camera-frame).