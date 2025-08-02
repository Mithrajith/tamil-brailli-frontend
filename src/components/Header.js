import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const Header = ({title, onBackPress, onMenuPress, showMenu = false}) => {
  return (
    <View style={styles.header}>
      {onBackPress && (
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
      )}
      <Text style={styles.title}>{title}</Text>
      {showMenu && onMenuPress && (
        <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
          <Text style={styles.menuButtonText}>☰</Text>
        </TouchableOpacity>
      )}
      {!showMenu && <View style={styles.placeholder} />}
    </View>
  );
};

const styles = StyleSheet.create({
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
    flex: 1,
    textAlign: 'center',
  },
  menuButton: {
    width: 30,
    alignItems: 'flex-end',
  },
  menuButtonText: {
    fontSize: 24,
    color: '#333',
  },
  placeholder: {
    width: 30,
  },
});

export default Header;
