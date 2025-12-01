
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
  },

  gradient: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },

  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },

  imageBox: {
    borderWidth: 4,
    borderColor: '#00aaff',
    padding: 4,
    marginTop: 60,
    borderRadius: 10,
    backgroundColor: '#000',
  },

  image: {
    width: 250,
    height: 250,
    borderRadius: 6,
  },

  name: {
    color: '#d5ceff',
    fontSize: 26,
    marginTop: 20,
    fontWeight: '700',
    textAlign: 'center',
  },

  infoBox: {
    backgroundColor: '#000',
    width: '100%',
    padding: 16,
    borderRadius: 20,
    marginTop: 20,
  },

  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },

  status: { color: '#2aa8ff' },
  especie: { color: '#b463ff' },
  genero: { color: '#ff66a3' },
  origem: { color: '#aef29a' },
  local: { color: '#ffd66c' },
});
