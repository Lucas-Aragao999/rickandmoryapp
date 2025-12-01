import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, FlatList, TextInput } from 'react-native';
import { fetchCharacters, API_BASE } from '../services/api';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/CharactersListStyles';
import CharacterCard from '../components/CharacterCard';

export default function CharactersListScreen({ navigation }) {
  const [characters, setCharacters] = useState([]);
  const [nextPage, setNextPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typingTimeout, setTypingTimeout] = useState(null);

  async function loadCharacters(url) {
    const data = await fetchCharacters(url);
    setCharacters(prev => [...prev, ...data.results]);
    setNextPage(data.info.next);
    setLoading(false);
  }

  useEffect(() => {
    loadCharacters();
  }, []);

  function handleSearch(text) {
    setSearch(text);

    if (typingTimeout) clearTimeout(typingTimeout);

    setTypingTimeout(setTimeout(async () => {
      setLoading(true);
      const data = await fetchCharacters(`${API_BASE}/?name=${text}`);
      setCharacters(data.results || []);
      setNextPage(data.info?.next || null);
      setLoading(false);
    }, 400));
  }

  return (
    <LinearGradient colors={['#0a0030', '#3b00c4']} style={styles.gradient}>
      <TextInput
        placeholder="Buscar personagem..."
        value={search}
        onChangeText={handleSearch}
        style={styles.search}
      />

      {loading && characters.length === 0 ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={characters}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <CharacterCard
              item={item}
              styles={styles}
              onPress={() =>
                navigation.navigate('CharacterDetail', { id: item.id })
              }
            />
          )}
          onEndReached={() => nextPage && loadCharacters(nextPage)}
          onEndReachedThreshold={0.3}
        />
      )}
    </LinearGradient>
  );
}
