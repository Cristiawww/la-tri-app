import { View, Text, StyleSheet, Image } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Image
        source={require('../assets/bandera-argentina.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.titulo}>
        Bienvenido
      </Text>

      <Text style={styles.texto}>
        Selección Argentina
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Información</Text>

        <Text style={styles.texto}>
          Explora información de la Selección Argentina de Fútbol.
        </Text>

        <View style={styles.tarjeta}>
          <Text style={styles.texto}>👨‍🏫 Director Técnico: Lionel Scaloni</Text>
          <Text style={styles.texto}>👨‍✈️ Capitán: Lionel Messi</Text>
          <Text style={styles.texto}>🏆 Copas América: 16</Text>
          <Text style={styles.texto}>⭐ Jugadores destacados:</Text>
          <Text style={styles.texto}>• Lionel Messi</Text>
          <Text style={styles.texto}>• Infantino</Text>
          <Text style={styles.texto}>• El Var</Text>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    padding:20,
    backgroundColor:'#F5F5F5'
  },

  logo:{
    width:180,
    height:180,
    marginBottom:20
  },

  titulo:{
    fontSize:28,
    fontWeight:'bold',
    color:'#1E3A8A'
  },

  texto:{
    fontSize:16,
    marginTop:8,
    textAlign:'center'
  },

  card:{
    backgroundColor:'#FFFFFF',
    width:'100%',
    padding:20,
    borderRadius:15,
    marginTop:20,
    elevation:5
  },

  cardTitle:{
    fontSize:22,
    fontWeight:'bold',
    marginBottom:15
  },

  tarjeta:{
    marginTop:15
  }

});