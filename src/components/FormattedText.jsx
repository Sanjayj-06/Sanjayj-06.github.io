import React from 'react';
import { StyleSheet, Text } from 'react-native';

export default function FormattedText({ children, style }) {
  const parts = String(children || '').split(/(\*\*.+?\*\*)/g);

  return (
    <Text style={style}>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <Text key={index} style={styles.bold}>
            {part.slice(2, -2)}
          </Text>
        ) : (
          part
        )
      )}
    </Text>
  );
}

const styles = StyleSheet.create({
  bold: {
    fontWeight: '700',
  },
});
