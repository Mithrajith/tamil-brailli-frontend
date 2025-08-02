import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const CustomButton = ({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  backgroundColor = '#87CEEB',
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {backgroundColor: disabled ? '#ccc' : backgroundColor},
        style,
      ]}
      onPress={onPress}
      disabled={disabled}>
      <Text style={[styles.buttonText, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 25,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default CustomButton;
