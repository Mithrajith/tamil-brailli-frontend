import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  Image,
} from 'react-native';

const UploadImageScreen = ({navigation}) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUploadImage = () => {
    // Simulate image upload - in real app, use react-native-image-picker
    const mockImage = {
      uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
      type: 'image/png',
      name: 'braille-image.png',
    };
    
    setSelectedImage(mockImage);
  };

  const handleGenerateText = () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please upload an image first');
      return;
    }

    setIsProcessing(true);
    
    // Simulate image processing
    setTimeout(() => {
      setIsProcessing(false);
      navigation.navigate('BrailleTranslation', {
        sourceType: 'upload',
        tamilText: 'தமிழ்',
        translatedText: 'அன்புள்ள நண்பர்களே, உங்கள் வருகைக்கு நன்றி. உங்கள் ஆதரவுக்கு நாங்கள் கடமைப்பட்டுள்ளோம்.',
      });
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Upload the image</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={handleUploadImage}>
          {selectedImage ? (
            <View style={styles.uploadedImageContainer}>
              <View style={styles.braillePattern}>
                {/* Simulate braille dots pattern */}
                {Array.from({length: 8}).map((_, rowIndex) => (
                  <View key={rowIndex} style={styles.brailleRow}>
                    {Array.from({length: 12}).map((_, dotIndex) => (
                      <View
                        key={dotIndex}
                        style={[
                          styles.brailleDot,
                          Math.random() > 0.5 && styles.activeDot,
                        ]}
                      />
                    ))}
                  </View>
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.uploadPlaceholder}>
              <Text style={styles.uploadIcon}>📁</Text>
              <Text style={styles.uploadText}>Tap to upload image</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.generateButton, isProcessing && styles.processingButton]}
          onPress={handleGenerateText}
          disabled={isProcessing}>
          <Text style={styles.generateButtonText}>
            {isProcessing ? 'Processing...' : 'Generate the text'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#e8e8e8',
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 24,
    color: '#333',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  imageContainer: {
    flex: 1,
    marginBottom: 40,
  },
  uploadPlaceholder: {
    flex: 1,
    backgroundColor: '#e0e0e0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ccc',
    borderStyle: 'dashed',
  },
  uploadedImageContainer: {
    flex: 1,
    backgroundColor: '#4A90A4',
    borderRadius: 15,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  braillePattern: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 15,
  },
  brailleRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  brailleDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginRight: 8,
  },
  activeDot: {
    backgroundColor: '#87CEEB',
    borderColor: '#87CEEB',
  },
  uploadIcon: {
    fontSize: 60,
    color: '#87CEEB',
    marginBottom: 20,
  },
  uploadText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  generateButton: {
    backgroundColor: '#87CEEB',
    borderRadius: 25,
    padding: 18,
    alignItems: 'center',
    marginBottom: 40,
  },
  processingButton: {
    backgroundColor: '#5B9BD5',
  },
  generateButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default UploadImageScreen;
