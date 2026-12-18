import { StyleSheet, Text, View } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Informations</Text>

      <Text style={styles.texte}>
        FSA Ouarzazate
      </Text>

      <Text style={styles.texte}>
        Projet pédagogique IAIL S5
      </Text>

      <Text style={styles.texte}>
        Toutes les données sont locales.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F5F7FA',
  },
  titre: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#003796',
    marginBottom: 25,
  },
  texte: {
    fontSize: 17,
    marginBottom: 15,
  },
});