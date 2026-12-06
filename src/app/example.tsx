import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import {Link} from 'expo-router';
export default function App() {
  const [count, setCount] = useState(0);

  const Increment = () => {
    setCount(count + 1);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 30 }}>{count}</Text>
      <Button onPress={Increment} title="Increment" />
      {/* <Button onPress={() => setCount(count - 1)} title="Decrement" /> */}
      <Link href='/'>
      <Text> Home Screen</Text>
      </Link>
    </View>
  );
}