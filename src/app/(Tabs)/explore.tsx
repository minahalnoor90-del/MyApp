import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Explore Campus Cafe</Text>

      <Text style={styles.subheading}>
        Welcome to our Cafe!
      </Text>

      <View style={styles.card}>
        <Text style={styles.title}>Our Services</Text>
        <Text style={styles.text}>Fresh and tasty food</Text>
        <Text style={styles.text}>Affordable prices</Text>
        <Text style={styles.text}>Fast food delivery</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Opening Hours</Text>
        <Text style={styles.text}>Monday - Saturday</Text>
        <Text style={styles.text}>9:00 AM - 8:00 PM</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>About Us</Text>
        <Text style={styles.text}>
          Campus Cafe provides delicious food
          for students at affordable prices.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    color: 'black',
  },
  subheading: {
    fontSize: 18,
    textAlign: 'center',
    margin: 20,
  },
  card: {
    backgroundColor: '#f2f2f2',
    padding: 20,
    marginVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#aaa',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  text: {
    fontSize: 17,
    marginVertical: 5,
    color: '#555',
  },
});