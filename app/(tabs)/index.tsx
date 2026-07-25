import { Text, View, StyleSheet } from 'react-native';
 import { Link } from 'expo-router'; 
 import { Image } from 'expo-image';

 import Button from '@/components/Button';
 import ImageViewer from '@/components/ImageViewer';

 const PlaceholderImage = require('@/assets/images/tataedoy.jpg');

export default function Index() {
  return (
    <View style={styles.container}>
           <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage} />
      </View>
            <View style={styles.footerContainer}>
        <Button theme="primary" label="Choose a photo" />
        <Button label="Use this photo" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e', // Dark background theme example
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
  },
  imageContainer: {
    flex: 1,
    paddingTop: 28,
  },
    footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 300,
  },
});