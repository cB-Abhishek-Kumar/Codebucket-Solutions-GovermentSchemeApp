import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SchemeCard({ item }: any) {
  console.log(item, 'ITEM)))))))');

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{item?.name}</Text>
      <Text style={styles.benefit}>{item?.occupation}</Text>
      <Text style={styles.reason}>{item?.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  benefit: {
    color: '#16A34A',
    fontWeight: '600',
    marginVertical: 6,
  },
  reason: {
    color: '#4B5563',
    fontSize: 16,
  },
});
