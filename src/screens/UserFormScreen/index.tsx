import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
} from 'react-native';
import { useCheckEligibilityMutation } from '../../Api/schemeApi';
import { useDispatch } from 'react-redux';
import { saveshemeData } from '../../features/eligibilitySlice';

export default function UserFormScreen({ navigation }) {
  const [age, setAge] = useState('');
  const [income, setIncome] = useState('');
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const [caste, setCaste] = useState('');
  const [occupation, setOccupation] = useState('');
  const [disability, setDisability] = useState('');
  const [familyStatus, setFamilyStatus] = useState('');
  

  const [checkEligibility, { isLoading }] = useCheckEligibilityMutation();


  const dispatch = useDispatch()

  const handleSubmit = async () => {
    if (!age || !income || !state || !district || !caste || !occupation) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const payload = {
      age: Number(age),
      income: Number(income),
      state,
      district,
      caste,
      occupation,
      disability,
      familyStatus,
    };

    try {
      const result = await checkEligibility(payload).unwrap();
      // Navigate to ResultsScreen and pass the results

      dispatch(saveshemeData(result))
      navigation.navigate('Results');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to fetch eligible schemes.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Details</Text>

      <TextInput
        style={styles.input}
        placeholder="Age"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />
      <TextInput
        style={styles.input}
        placeholder="Annual Income"
        keyboardType="numeric"
        value={income}
        onChangeText={setIncome}
      />
      <TextInput
        style={styles.input}
        placeholder="State"
        value={state}
        onChangeText={setState}
      />
      <TextInput
        style={styles.input}
        placeholder="District"
        value={district}
        onChangeText={setDistrict}
      />
      <TextInput
        style={styles.input}
        placeholder="Caste / Category"
        value={caste}
        onChangeText={setCaste}
      />
      <TextInput
        style={styles.input}
        placeholder="Occupation"
        value={occupation}
        onChangeText={setOccupation}
      />

      <Text style={styles.label}>Disability</Text>
      <View style={styles.optionRow}>
        {['yes', 'no'].map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[styles.optionButton, disability === opt && styles.optionActive]}
            onPress={() => setDisability(opt)}
          >
            <Text style={[styles.optionText, disability === opt && styles.optionTextActive]}>
              {opt.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Family Status</Text>
      <View style={styles.optionRow}>
        {[
          { key: 'bpl', label: 'Single' },
          { key: 'apl', label: 'Married' },
        ].map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={[styles.optionButton, familyStatus === opt.key && styles.optionActive]}
            onPress={() => setFamilyStatus(opt.key)}
          >
            <Text style={[styles.optionText, familyStatus === opt.key && styles.optionTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Check Eligibility</Text>}
      </TouchableOpacity>
       {isLoading && (
        <Modal transparent={true} animationType="fade">
          <View style={styles.loaderOverlay}>
            <ActivityIndicator size="large" color="#0B63CE" />
            <Text style={styles.loaderText}>Checking eligibility...</Text>
          </View>
        </Modal>
      )}
    </ScrollView>
  );
}

// Keep your existing styles here...

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0B63CE',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 16,
    fontSize: 16,
    color: '#374151',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    color: '#374151',
  },
  optionRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  optionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginRight: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionActive: {
    backgroundColor: '#0B63CE',
    borderColor: '#0B63CE',
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  optionTextActive: {
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#0B63CE',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
    loaderOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

