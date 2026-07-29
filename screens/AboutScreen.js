import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>👨 Acerca de mi </Text>

      <Text style={styles.texto}>Nombre: Cristian Araujo</Text>
      <Text style={styles.texto}>Carrera: Ingeniería en Software</Text>
      <Text style={styles.texto}>Universidad: Universidad Central del Ecuador</Text>
      <Text style={styles.texto}>
       Espero poder pasar y si no es asi gracias por todo, nos veremos en una proxima
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    padding:20
  },

  titulo:{
    fontSize:26,
    fontWeight:'bold',
    marginBottom:20
  },

  texto:{
    fontSize:18,
    marginBottom:10,
    textAlign:'center'
  }
});