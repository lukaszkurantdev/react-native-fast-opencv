import { useState } from 'react';
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  ColorConversionCodes,
  DataTypes,
  Mat,
  OpenCV,
} from 'react-native-fast-opencv';
import { launchImageLibrary, type Asset } from 'react-native-image-picker';
import { createWorkletRuntime, runOnRuntimeAsync } from 'react-native-worklets';

const opencvRuntime = createWorkletRuntime({ name: 'opencv' });

export function LineSegmentDetectorExample() {
  const [photo, setPhoto] = useState<Asset | null>(null);
  const [result, setResult] = useState<{
    original: string;
    processed: string;
  } | null>(null);

  const getImageFromGallery = async () => {
    const selection = await launchImageLibrary({
      mediaType: 'photo',
      includeBase64: true,
    });
    const selected = selection.assets?.at(0);

    if (selected?.base64) {
      setPhoto(selected);
      setResult(null);
    }
  };

  const processImage = async () => {
    const base64 = photo?.base64;
    if (!base64) {
      return;
    }

    const images = await runOnRuntimeAsync(opencvRuntime, () => {
      'worklet';
      const src = Mat.createFromBase64(base64);
      const gray = Mat.create(0, 0, DataTypes.CV_8UC1);
      const dst = Mat.create(0, 0, DataTypes.CV_8UC3);
      const lines = Mat.create(0, 0, DataTypes.CV_32FC4);
      const lsd = OpenCV.createLineSegmentDetector();

      try {
        const { channels } = src.toBuffer('uint8');
        const input = channels === 1 ? src : gray;

        if (channels !== 1) {
          OpenCV.cvtColor(src, gray, ColorConversionCodes.COLOR_BGR2GRAY);
        }

        lsd.detect(input, lines);
        OpenCV.cvtColor(input, dst, ColorConversionCodes.COLOR_GRAY2BGR);
        lsd.drawSegments(dst, lines);
        return { original: input.toBase64(), processed: dst.toBase64() };
      } finally {
        lsd.release();
        lines.release();
        src.release();
        gray.release();
        dst.release();
      }
    });

    setResult(images);
  };

  return (
    <View style={styles.container}>
      <Button title="Select photo" onPress={getImageFromGallery} />
      <Button title="Process" onPress={processImage} />

      <ScrollView contentContainerStyle={styles.images}>
        {photo?.uri && !result ? (
          <Image source={{ uri: photo.uri }} style={styles.image} />
        ) : null}

        {result ? (
          <>
            <Text style={styles.heading}>Grayscale</Text>
            <Image
              source={{ uri: 'data:image/jpeg;base64,' + result.original }}
              style={styles.image}
            />
            <Text style={styles.heading}>Line segments</Text>
            <Image
              source={{ uri: 'data:image/jpeg;base64,' + result.processed }}
              style={styles.image}
            />
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
  images: {
    padding: 16,
    gap: 12,
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },
});
