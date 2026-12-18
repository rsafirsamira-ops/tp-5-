
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function Accueil() {
  const nombreActivites = activites.length;

  const nombreCompletes = activites.filter(
    (activite) => activite.restantes === 0
  ).length;

  const nombreDisponibles = activites.filter(
    (activite) => activite.restantes > 0
  ).length;

  const totalPlaces = activites.reduce(
    (total, activite) => total + activite.restantes,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>

      <Text style={styles.statistique}>
        Nombre d'activités : {nombreActivites}
      </Text>

      <Text style={styles.statistique}>
        Activités complètes : {nombreCompletes}
      </Text>

      <Text style={styles.statistique}>
        Activités avec des places : {nombreDisponibles}
      </Text>

      <Text style={styles.statistique}>
        Places restantes : {totalPlaces}
      </Text>

      <Link href="/activites" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.texteBouton}>Toutes les activités</Text>
        </Pressable>
      </Link>

      <Link href="/activites?categorie=atelier&disponibles=1" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.texteBouton}>Ateliers disponibles</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#F5F7FA',
  },
  titre: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#003796',
  },
  statistique: {
    fontSize: 18,
    marginBottom: 15,
  },
  bouton: {
    backgroundColor: '#003796',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },
  texteBouton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
