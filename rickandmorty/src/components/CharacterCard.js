// src/components/CharacterCard.js
import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

export default function CharacterCard({ item, onPress, styles }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <Text style={styles.name}>{item.name}</Text>
    </TouchableOpacity>
  );
}
