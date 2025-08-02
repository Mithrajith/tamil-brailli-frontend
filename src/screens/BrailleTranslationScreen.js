import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';

const BrailleTranslationScreen = ({navigation, route}) => {
  const {tamilText, translatedText} = route.params || {
    tamilText: 'தமிழ்',
    translatedText: 'அன்புள்ள நண்பர்களே, உங்கள் வருகைக்கு நன்றி. உங்கள் ஆதரவுக்கு நாங்கள் கடமைப்பட்டுள்ளோம்.',
  };

  // Generate braille pattern based on text
  const generateBraillePattern = () => {
    const rows = 6;
    const cols = 20;
    const pattern = [];
    
    for (let i = 0; i < rows; i++) {
      const row = [];
      for (let j = 0; j < cols; j++) {
        row.push(Math.random() > 0.4); // Random pattern for demo
      }
      pattern.push(row);
    }
    return pattern;
  };

  const braillePattern = generateBraillePattern();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Braille Translation</Text>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('Menu')}>
          <Text style={styles.menuButtonText}>☰</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.imageContainer}>
          <View style={styles.tamilTextContainer}>
            <Text style={styles.tamilText}>{tamilText}</Text>
          </View>
          
          <View style={styles.brailleContainer}>
            {braillePattern.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.brailleRow}>
                {row.map((dot, dotIndex) => (
                  <View
                    key={dotIndex}
                    style={[
                      styles.brailleDot,
                      dot && styles.activeDot,
                    ]}
                  />
                ))}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.translationSection}>
          <Text style={styles.sectionTitle}>Tamil</Text>
          <Text style={styles.translatedText}>{translatedText}</Text>
        </View>
      </ScrollView>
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
    paddingHorizontal: 20,
  },
  imageContainer: {
    backgroundColor: '#d0d0d0',
    borderRadius: 15,
    padding: 20,
    marginTop: 20,
    marginBottom: 30,
    alignItems: 'center',
  },
  tamilTextContainer: {
    marginBottom: 20,
  },
  tamilText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4A90A4',
    textAlign: 'center',
  },
  brailleContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 10,
    padding: 15,
  },
  brailleRow: {
    flexDirection: 'row',
    marginBottom: 6,
    justifyContent: 'center',
  },
  brailleDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
    marginHorizontal: 2,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  activeDot: {
    backgroundColor: '#4A90A4',
    borderColor: '#4A90A4',
  },
  translationSection: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  translatedText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
});

export default BrailleTranslationScreen;
