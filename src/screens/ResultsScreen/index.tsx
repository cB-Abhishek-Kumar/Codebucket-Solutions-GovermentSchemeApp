import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import SchemeCard from '../../components/atoms/SchemeCard';
import { useSelector } from 'react-redux';

export default function ResultsScreen() {
  const listdata = useSelector((state: any) => state?.eligibility?.listRes);
  console.log(listdata, 'ListData-------');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Eligible Goverment Schemes</Text>

      <FlatList
        data={listdata?.eligibleSchemes || []} 
        keyExtractor={item => item.toString()}
        contentContainerStyle={styles.containerBox}
        renderItem={({ item }) => {
          return <SchemeCard item={item} />;
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    marginTop:40
  },
  containerBox:{
    marginTop:10
  }
});
