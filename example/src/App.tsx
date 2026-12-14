import { ImageExample } from './examples/ImageExample';
import { Route, type StackParamList } from './types';
import { CameraRealtimeDetection } from './examples/CameraRealtimeDetection';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home } from './home/Home';
import { CameraPassthrough } from './examples/CameraPassthrough';
import { DocumentDetection } from './examples/DocumentDetection';
import { FitEllipseExample } from './examples/FitEllipseExample';
import { MomentsExample } from './examples/MomentsExample';
import { CLAHEExample } from './examples/CLAHEExample';
import { LineSegmentDetectorExample } from './examples/LineSegmentDetectorExample';

const Stack = createNativeStackNavigator<StackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name={Route.Home}
          component={Home}
          options={{ title: 'Examples' }}
        />
        <Stack.Screen name={Route.ImageBlur} component={ImageExample} />
        <Stack.Screen
          name={Route.CameraPassthrough}
          component={CameraPassthrough}
        />
        <Stack.Screen name={Route.FitEllipse} component={FitEllipseExample} />
        <Stack.Screen
          name={Route.Moments}
          component={MomentsExample}
          options={{ title: 'Image Moments' }}
        />
        <Stack.Screen name={Route.CLAHE} component={CLAHEExample} />
        <Stack.Screen
          name={Route.LineSegmentDetector}
          component={LineSegmentDetectorExample}
          options={{ title: 'Line Segment Detector' }}
        />
        <Stack.Screen
          name={Route.CameraRealtimeDetection}
          component={CameraRealtimeDetection}
        />
        <Stack.Screen
          name={Route.DocumentDetection}
          component={DocumentDetection}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
