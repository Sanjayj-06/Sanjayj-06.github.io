import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { splitDescriptionPoints } from '../services/googleSheetService';
import FormattedText from './FormattedText';

export default function DescriptionList({ description, style, containerStyle }) {
  const points = splitDescriptionPoints(description);
  if (points.length === 0) return null;

  return (
    <View style={[styles.list, containerStyle]}>
      {points.map((point, index) => (
        <View key={`${index}-${point}`} style={styles.row}>
          <Text style={styles.bullet}>•</Text>
          <FormattedText style={[styles.text, style]}>{point}</FormattedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bullet: {
    width: 18,
    fontSize: 16,
    lineHeight: 24,
    color: '#2563EB',
  },
  text: {
    flex: 1,
    textAlign: 'justify',
  },
});
