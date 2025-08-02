import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';

const ScanImageScreen = ({navigation}) => {
  const [isScanning, setIsScanning] = useState(false);

  const handleScanImage = () => {
    setIsScanning(true);
    
    // Simulate image scanning process
    setTimeout(() => {
      setIsScanning(false);
      // Navigate to translation screen with scanned data
      navigation.navigate('BrailleTranslation', {
        sourceType: 'scan',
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
        <Text style={styles.title}>Scan the image</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.cameraContainer}>
          <View style={styles.cameraPlaceholder}>
            <Text style={styles.cameraIcon}>📷</Text>
            <Text style={styles.instructionText}>
              Point camera at Braille text
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.generateButton, isScanning && styles.scanningButton]}
          onPress={handleScanImage}
          disabled={isScanning}>
          <Text style={styles.generateButtonText}>
            {isScanning ? 'Scanning...' : 'Generate the text'}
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
  cameraContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  cameraPlaceholder: {
    width: '100%',
    height: 400,
    backgroundColor: '#e0e0e0',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ccc',
    borderStyle: 'dashed',
  },
  cameraIcon: {
    fontSize: 60,
    color: '#87CEEB',
    marginBottom: 20,
  },
  instructionText: {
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
  scanningButton: {
    backgroundColor: '#5B9BD5',
  },
  generateButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ScanImageScreen;
