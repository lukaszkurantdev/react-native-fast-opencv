# Worklets Integration

Operations on images can be time-consuming, and the library works with synchronous functions, hence it is a good idea to move the execution of the operation to another thread, so as not to block the JavaScript thread. [react-native-worklets](https://docs.swmansion.com/react-native-worklets/) allows these tasks to be delegated to another thread.

> `react-native-worklets` is the same library that powers Reanimated 4 and VisionCamera 5 frame processors. If you already use one of them, it is most likely already installed.

1. Add library:

```
yarn add react-native-worklets
```

And then:

```
cd ios && pod install
```

2. Add the babel plugin to your `babel.config.js` (it has to be listed last):

```
module.exports = {
  plugins: [
    // ...
    'react-native-worklets/plugin',
  ],
  // ...
};
```

3. Restart Metro with clean cache:

```
yarn start --reset-cache
```

You can find a detailed description of the installation process [here](https://docs.swmansion.com/react-native-worklets/docs/).

> Previous versions of this documentation used [react-native-worklets-core](https://github.com/margelo/react-native-worklets-core). Its latest release does not compile on iOS with React Native 0.88 and later (it relies on the removed legacy bridge), so `react-native-worklets` is the recommended choice.

### Usage

The methods of use are [here](../usage#calculations-from-separated-thread).
