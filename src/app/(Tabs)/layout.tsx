import React from 'react';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: 'Menu' }}
      />

      <Tabs.Screen
        name="details"
        options={{ title: 'Details' }}
      />
    </Tabs>
  );
}