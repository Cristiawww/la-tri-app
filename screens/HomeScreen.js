import { View, Text, StyleSheet, Image } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Image
        source={require('../assets/logo_españa.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.titulo}>
        Bienvenido
      </Text>

      <Text style={styles.texto}>
        Aplicación oficial de la Selección Española
      </Text>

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
    color:'#AA151B'
  },

  texto:{
    fontSize:18,
    marginTop:10,
    textAlign:'center'
  }

});