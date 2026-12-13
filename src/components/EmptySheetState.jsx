import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function EmptySheetState({ loading, error, tabName }) {
  if (loading) {
    return (
      <View style={styles.box}>
        <Text style={styles.text}>Syncing {tabName} from Google Sheets...</Text>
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
      <Text style={styles.text}>No entries added in the &ldquo;{tabName}&rdquo; tab yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: 16,
    paddingVertical: 22,
    paddingHorizontal: 24,
  },
  text: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#64748B',
  },
});
