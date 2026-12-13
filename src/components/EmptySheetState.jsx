import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function EmptySheetState({ loading, error, tabName }) {
  if (loading) {
    return (
      <View style={styles.box}>
        <Text style={styles.text}>Loading {tabName}...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.box}>
        <Text style={styles.text}>Unable to load {tabName} from Google Sheets right now.</Text>
      </View>
    );
  }

  return (
    <View style={styles.box}>
      <Text style={styles.text}>No entries added in the &ldquo;{tabName}&rdquo; sheet yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 22,
  },
  text: {
    fontSize: 14.5,
    color: '#64748B',
  },
});
