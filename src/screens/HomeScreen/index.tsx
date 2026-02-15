import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const HomeScreen = ({ navigation }) => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0B63CE" />

      <LinearGradient
        colors={['#0B63CE', '#0A4FB3', '#083A8F']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Top Content */}
          <View style={styles.content}>
            <Text style={styles.title}>Govt Scheme{'\n'}Finder</Text>

            <Text style={styles.subtitle}>
              Find government schemes{'\n'}you are eligible for.
            </Text>

            <Image
              source={require('../../assets/bg.png')}
              style={styles.image}
              resizeMode="contain"
            />
          </View>

          {/* Bottom Button */}
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.button}
            onPress={() => navigation.navigate('Form')}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>
    </>
  );
};

export default HomeScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    marginTop: 70,
  },
  title: {
    fontSize: 46,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 44,
  },
  subtitle: {
    fontSize: 20,
    color: '#E8F0FF',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 22,
  },
  image: {
    width: '100%',
    height: 280,
    marginTop: 45,
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonText: {
    color: '#0B63CE',
    fontSize: 16,
    fontWeight: '700',
  },
});
