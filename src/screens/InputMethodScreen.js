import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';

const InputMethodScreen = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Input Method</Text>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('Menu')}>
          <Text style={styles.menuButtonText}>☰</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.waveContainer}>
          <View style={styles.waveBackground} />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.methodButton}
            onPress={() => navigation.navigate('ScanImage')}>
            <View style={styles.iconContainer}>
              <Text style={styles.scanIcon}>📷</Text>
            </View>
            <Text style={styles.buttonText}>Scan Image</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.methodButton}
            onPress={() => navigation.navigate('UploadImage')}>
            <View style={styles.iconContainer}>
              <Text style={styles.uploadIcon}>🖼️</Text>
            </View>
            <Text style={styles.buttonText}>Upload Image</Text>
          </TouchableOpacity>
        </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#e8e8e8',
  },
  backButton: {
    width: 30,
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
  menuButton: {
    width: 30,
    alignItems: 'flex-end',
  },
  menuButtonText: {
    fontSize: 24,
    color: '#333',
  },
  content: {
    flex: 1,
  },
  waveContainer: {
    height: 300,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 40,
    borderRadius: 15,
    overflow: 'hidden',
  },
  waveBackground: {
    flex: 1,
    backgroundColor: '#4A90A4',
    // Create a wave-like gradient effect
    backgroundImage: 'linear-gradient(45deg, #4A90A4 0%, #87CEEB 50%, #4A90A4 100%)',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 40,
  },
  methodButton: {
    alignItems: 'center',
    width: 120,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#87CEEB',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  scanIcon: {
    fontSize: 30,
    color: '#fff',
  },
  uploadIcon: {
    fontSize: 30,
    color: '#fff',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});

export default InputMethodScreen;
