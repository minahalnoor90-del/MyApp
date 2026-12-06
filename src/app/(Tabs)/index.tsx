import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Button
} from 'react-native';

import MenuCard from '../../components/MenuCard';

// Menu item type
type MenuItem = {
  id: string;
  name: string;
  price: number;
  details?: string;
};

export default function HomeScreen() {

  const [menu] = useState<MenuItem[]>([
    { id: '1', name: 'Chicken Burger', price: 150, details: 'Fresh chicken burger' },
    { id: '2', name: 'Pizza', price: 250, details: 'Cheese pizza' },
    { id: '3', name: 'Zinger Roll', price: 180 },
    { id: '4', name: 'French Fries', price: 100, details: 'Crispy fries' },
    { id: '5', name: 'Sandwich', price: 120 }
  ]);

  const [count, setCount] = useState<number>(0);
  const [total, setTotal] = useState<number>(0);

  // Add item to order
  const handleAdd = (price: number) => {
    setCount(prev => prev + 1);
    setTotal(prev => prev + price);
  };

  // Clear order
  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  // Display menu items
  const renderItem = ({ item }: { item: MenuItem }) => (
    <MenuCard
      name={item.name}
      price={item.price}
      details={item.details}
      onPress={() => handleAdd(item.price)}
    />
  );

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Campus Cafe
      </Text>

      <Text style={styles.count}>
        {menu.length} items on the menu
      </Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No items found
          </Text>
        }
      />

      <Text style={styles.order}>
        Items: {count}
      </Text>

      <Text style={styles.order}>
        Total: Rs. {total}
      </Text>

      <Button
        title="Clear Order"
        onPress={handleClear}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffffff'
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15
  },

  count: {
    fontSize: 18,
    marginBottom: 10
  },

  empty: {
    textAlign: 'center',
    fontSize: 18,
    marginTop: 20
  },

  order: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 5
  }

});