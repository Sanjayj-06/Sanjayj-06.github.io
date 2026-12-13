import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const isCenter = align === 'center';

  return (
    <View style={[styles.wrapper, isCenter && styles.wrapperCenter]}>
      <View style={styles.eyebrowPill}>
        <View style={styles.eyebrowDot} />
        <Text style={styles.eyebrowText}>{eyebrow}</Text>
      </View>

      <Text style={[styles.title, isCenter && styles.textCenter]}>{title}</Text>

      {subtitle ? (
        <Text style={[styles.subtitle, isCenter && styles.subtitleCenter]}>{subtitle}</Text>
      ) : null}

      <View style={[styles.accentBar, isCenter && styles.accentBarCenter]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 36,
  },
  wrapperCenter: {
    alignItems: 'center',
  },
  eyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
    marginBottom: 14,
  },
  eyebrowDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#2563EB',
    marginRight: 8,
  },
  eyebrowText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: '#1D4ED8',
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '800',
    color: '#0B2D6B',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 26,
    color: '#475569',
    maxWidth: 680,
  },
  subtitleCenter: {
    textAlign: 'center',
  },
  textCenter: {
    textAlign: 'center',
  },
  accentBar: {
    width: 56,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#2563EB',
    marginTop: 16,
  },
  accentBarCenter: {
    alignSelf: 'center',
  },
});
