import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { fetchCharacterDetail } from '../services/api';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/CharacterDetailStyles';

export default function CharacterDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    async function load() {
      const data = await fetchCharacterDetail(id);
      setCharacter(data);
    }
    load();
  }, []);

  if (!character) {
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;
  }

  return (
    <LinearGradient colors={['#0a0030', '#3b00c4']} style={styles.gradient}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={{ color: 'white', fontSize: 28 }}>{'←'}</Text>
      </TouchableOpacity>

      <View style={styles.imageBox}>
        <Image source={{ uri: character.image }} style={styles.image} />
      </View>

      <Text style={styles.name}>{character.name}</Text>

      <View style={styles.infoBox}>
        <Text style={[styles.label, styles.status]}>Status: {character.status}</Text>
        <Text style={[styles.label, styles.especie]}>Espécie: {character.species}</Text>
        <Text style={[styles.label, styles.genero]}>Gênero: {character.gender}</Text>
        <Text style={[styles.label, styles.origem]}>Origem: {character.origin?.name}</Text>
        <Text style={[styles.label, styles.local]}>Local: {character.location?.name}</Text>
      </View>
    </LinearGradient>
  );
}
