import { ScrollView } from 'react-native';
import { Route } from '../types';
import { Item } from './Item';

interface ItemDetails {
  title: string;
  emoji: string;
  description: string;
  route: Route;
  testId?: string;
}

const items: ItemDetails[] = [
  {
    title: 'CLAHE',
    emoji: '🌗',
    description: 'Enhance image contrast',
    route: Route.CLAHE,
  },
  {
    title: 'Line Segment Detector',
    emoji: '📏',
    description: 'Detect and draw line segments',
    route: Route.LineSegmentDetector,
  },
  {
    title: 'Image Blur',
    emoji: '🔍',
    description: 'Blur an image',
    route: Route.ImageBlur,
  },
  {
    title: 'Fit Ellipse',
    emoji: '🟠',
    description: 'Fit and draw an ellipse from contour points',
    route: Route.FitEllipse,
  },
  {
    title: 'Image Moments',
    emoji: '⚖️',
    description: 'Area, centroid and Hu invariants of a shape',
    route: Route.Moments,
  },
  {
    title: 'Camera Passthrough',
    emoji: '📷',
    description: 'Pass camera feed through',
    route: Route.CameraPassthrough,
  },
  {
    title: 'Camera Realtime Detection',
    emoji: '📷',
    description: 'Detect objects in realtime',
    route: Route.CameraRealtimeDetection,
  },
  {
    title: 'Document Detection',
    emoji: '📷',
    description: 'Detect documents in realtime',
    route: Route.DocumentDetection,
  },
];

export const Home = () => {
  return (
    <ScrollView>
      {items.map((item, index) => (
        <Item key={index} {...item} />
      ))}
    </ScrollView>
  );
};
