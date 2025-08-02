import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const BraillePattern = ({pattern, containerStyle}) => {
  if (!pattern || !Array.isArray(pattern)) {
    return null;
  }

  return (
    <View style={[styles.container, containerStyle]}>
      {pattern.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((dot, dotIndex) => (
            <View
              key={dotIndex}
              style={[styles.dot, dot && styles.activeDot]}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#ccc',
    marginHorizontal: 2,
  },
  activeDot: {
    backgroundColor: '#4A90A4',
    borderColor: '#4A90A4',
  },
});

export default BraillePattern;
