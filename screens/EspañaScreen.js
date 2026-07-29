import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function EspañaScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Image
        source={require('../assets/bandera-españa.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.titulo}>🇪🇸 Selección Española</Text>

      <View style={styles.tarjeta}>
        <Text style={styles.texto}>👨‍🏫 Director Técnico: Luis de la Fuente</Text>
        <Text style={styles.texto}>👨‍✈️ Capitán: Álvaro Morata</Text>
        <Text style={styles.texto}>🏆 Eurocopas: 4</Text>
        <Text style={styles.texto}>⭐ Jugadores destacados:</Text>
        <Text style={styles.texto}>• Pedri</Text>
        <Text style={styles.texto}>• Lamine Yamal</Text>
        <Text style={styles.texto}>• Nico Williams</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F5F5F5',
  },

  logo: {
    width: 160,
    height: 160,
    marginBottom: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#AA151B',
    marginBottom: 20,
  },

  tarjeta: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },

  texto: {
    fontSize: 18,
    marginBottom: 10,
  },
});