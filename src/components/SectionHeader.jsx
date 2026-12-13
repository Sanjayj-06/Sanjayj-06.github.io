import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SectionHeader({ eyebrow, title }) {
  return (
    <View style={styles.wrapper}>
      {eyebrow ? (
        <View style={styles.eyebrowPill}>
          <View style={styles.eyebrowDot} />
          <Text style={styles.eyebrowText}>{eyebrow}</Text>
        </View>
      ) : null}

      <Text style={styles.title}>{title}</Text>
      <View style={styles.accentBar} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 32,
  },
  eyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 5,
    paddingHorizontal: 13,
    borderRadius: 999,
    marginBottom: 12,
  },
  eyebrowDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: '#2563EB',
    marginRight: 8,
  },
  eyebrowText: {
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#1D4ED8',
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
