import { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/HomeScreen';
import EspañaScreen from './screens/EspañaScreen';
import AboutScreen from './screens/AboutScreen';

const Tab = createBottomTabNavigator();

export default function App() {

  const [splashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  
  if (splashVisible) {
    return (
      <View style={styles.splashContainer}>

        <View style={styles.rojoSuperior}/>
        <View style={styles.amarillo}/>
        <View style={styles.rojoInferior}/>

        <View style={styles.overlay}>

          <Image
            source={require('./assets/logo_españa.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.titulo}>
            Selección Española
          </Text>

          <Text style={styles.subtitulo}>
            Bienvenido
          </Text>

        </View>

      </View>
    );
  }

  // -------- APP --------

  return (
    <NavigationContainer>

      <Tab.Navigator>

        <Tab.Screen
          name="Home"
          component={HomeScreen}
        />

        <Tab.Screen
          name="España"
          component={EspañaScreen}
        />

        <Tab.Screen
          name="Acerca"
          component={AboutScreen}
        />

      </Tab.Navigator>

    </NavigationContainer>
  );
}

const styles = StyleSheet.create({

  splashContainer:{
    flex:1
  },

  rojoSuperior:{
    position:'absolute',
    top:0,
    left:0,
    right:0,
    height:'25%',
    backgroundColor:'#AA151B'
  },

  amarillo:{
    position:'absolute',
    top:'25%',
    left:0,
    right:0,
    height:'50%',
    backgroundColor:'#F1BF00'
  },

  rojoInferior:{
    position:'absolute',
    top:'75%',
    left:0,
    right:0,
    height:'25%',
    backgroundColor:'#AA151B'
  },

  overlay:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },

  logo:{
    width:180,
    height:180,
    marginBottom:20
  },

  titulo:{
    fontSize:30,
    fontWeight:'bold',
    color:'#FFFFFF'
  },

  subtitulo:{
    fontSize:18,
    color:'#FFFFFF',
    marginTop:10
  }

});