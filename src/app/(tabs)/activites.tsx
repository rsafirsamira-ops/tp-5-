import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CarteActivite from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function Activites() {
  const params = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const categorie = params.categorie;
  const disponibles = params.disponibles;

  const activitesFiltrees = activites.filter((activite) => {
    const correspondCategorie =
      !categorie || activite.categorie.toLowerCase() === categorie.toLowerCase();

    const correspondDisponibilite =
      disponibles !== '1' || activite.restantes > 0;

    return correspondCategorie && correspondDisponibilite;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Liste des activités</Text>

      <Text style={styles.nombre}>
        {activitesFiltrees.length} activités trouvées
      </Text>

      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite activite={item} />
        )}
        ListEmptyComponent={
          <Text style={styles.vide}>Aucune activité trouvée.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    paddingTop: 15,
  },
  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003796',
    textAlign: 'center',
  },
  nombre: {
    textAlign: 'center',
    margin: 12,
    fontSize: 16,
  },
  vide: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
  },
});