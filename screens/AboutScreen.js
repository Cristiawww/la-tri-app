import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>👨 Acerca de</Text>

      <Text style={styles.texto}>Nombre: TU NOMBRE</Text>
      <Text style={styles.texto}>Carrera: Ingeniería en Software</Text>
      <Text style={styles.texto}>Universidad: TU UNIVERSIDAD</Text>
      <Text style={styles.texto}>
        Aplicación desarrollada con React Native y Expo.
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