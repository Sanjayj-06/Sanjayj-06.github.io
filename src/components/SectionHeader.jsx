import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SectionHeader({ title }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.accentBar} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 32,
  },
  title: {
    fontSize: 31,
    lineHeight: 38,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    letterSpacing: -0.5,
  },
  accentBar: {
    width: 52,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#2563EB',
    marginTop: 12,
  },
});
