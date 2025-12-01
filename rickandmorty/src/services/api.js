export const API_BASE = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(url = API_BASE) {
  const response = await fetch(url);
  return response.json();
}

export async function fetchCharacterDetail(id) {
  const response = await fetch(`${API_BASE}/${id}`);
  return response.json();
}
