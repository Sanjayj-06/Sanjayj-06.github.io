import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SectionHeader({ title }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.rule} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 28,
  },
  title: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '700',
    color: '#0F295C',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: -0.4,
  },
  rule: {
    width: 40,
    height: 3,
    backgroundColor: '#1D4ED8',
    marginTop: 10,
    borderRadius: 2,
  },
});
