
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
  },

  gradient: {
    flex: 1,
    padding: 16,
  },

  search: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 25,
    padding: 12,
    color: 'white',
    marginBottom: 16,
  },

  listContent: {
    paddingBottom: 40,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0b0b0b',
    padding: 14,
    borderRadius: 30,
    marginBottom: 12,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 50,
    marginRight: 14,
  },

  name: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },

  info: {
    color: '#bbbbbb',
    fontSize: 14,
  },
});
