import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

type Props = {
  name: string;
  price: number;
  details?: string;
  onPress: () => void;
};

export default function MenuCard({
  name,
  price,
  details,
  onPress
}: Props) {

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>

        <Text style={styles.name}>
          {name}
        </Text>

        <Text style={styles.price}>
          Rs. {price}
        </Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    backgroundColor: '#f5f5f5'
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold'
  },

  price: {
    fontSize: 17,
    marginTop: 5
  },

  details: {
    fontSize: 14,
    marginTop: 5,
    color: 'gray'
  }
});