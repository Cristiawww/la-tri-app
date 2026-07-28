import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  SafeAreaView,
} from 'react-native';

// Componente principal de la aplicación
export default function App() {

  // Estado para controlar si mostrar el splash o la pantalla principal
  const [splashVisible, setSplashVisible] = useState(true);

  // Al cargar la app, espero 2.5 segundos y luego paso al Home
  useEffect(() => {
    const temporizador = setTimeout(() => {
      setSplashVisible(false);
    }, 2500);

    // Limpio el temporizador si el componente se desmonta
    return () => clearTimeout(temporizador);
  }, []);

  // ---- SPLASH SCREEN con bandera del Ecuador de fondo ----
  if (splashVisible) {
    return (
      <View style={estilos.splashContenedor}>
        <StatusBar style="dark" />

        {/* Franja amarilla - mitad superior (como la bandera real) */}
        <View style={estilos.franjaAmarilla} />

        {/* Franja azul - cuarto medio */}
        <View style={estilos.franjaAzul} />

        {/* Franja roja - cuarto inferior */}
        <View style={estilos.franjaRoja} />

        {/* Logo y texto flotando sobre la bandera */}
        <View style={estilos.splashOverlay}>
          <Image
            source={require('./assets/logo_españa.png')}
            style={estilos.splashLogo}
            resizeMode="contain"
          />
          <Image
            source={require('./assets/logo-tri.png')}
            style={estilos.splashLogo}
            resizeMode="contain"
          />
          <Text style={estilos.splashTexto}>Ecuador - La Tri</Text>
          <Text style={estilos.splashSubtexto}>¡Vamos con todo!</Text>
        </View>

      </View>
    );
  }

  // ---- HOME SCREEN ----
  return (
    <SafeAreaView style={estilos.contenedor}>
      <StatusBar style="light" />

      {/* Encabezado con nombre del equipo */}
      <View style={estilos.encabezado}>
        <Text style={estilos.encabezadoTexto}>🇪🇨 Selección Ecuatoriana</Text>
      </View>

      <ScrollView contentContainerStyle={estilos.scroll}>

        {/* Logo del equipo */}
        <Image
          source={require('./assets/logo_españa.png')}
          style={estilos.logo}
          resizeMode="contain"
        />
        <Image
          source={require('./assets/logo-tri.png')}
          style={estilos.logo}
          resizeMode="contain"
        />

        {/* Tarjeta con datos del equipo */}
        <View style={estilos.tarjeta}>
          <Text style={estilos.tarjetaTitulo}>Datos del Equipo</Text>
          <Text style={estilos.datoDatos}>🌎  Confederación: CONMEBOL</Text>
          <Text style={estilos.datoDatos}>👨‍💼  Entrenador: Sebastián Beccacece</Text>
          <Text style={estilos.datoDatos}>🏟️  Estadio: Rodrigo Paz Delgado, Quito</Text>
          <Text style={estilos.datoDatos}>📅  Fundación: 30 de septiembre de 1925</Text>
          <Text style={estilos.datoDatos}>🏆  Mundiales: 2002, 2006, 2014, 2022</Text>
        </View>

        {/* Botón interactivo */}
        <TouchableOpacity
          style={estilos.boton}
          onPress={() => Alert.alert(
            '¡Vamos Ecuador! 🇪🇨',
            'La Tri es el orgullo de todos los ecuatorianos. ¡Arriba La Tri!'
          )}
        >
          <Text style={estilos.botonTexto}>⚽ ¡Dale La Tri!</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

// ---- ESTILOS ----
const estilos = StyleSheet.create({

  // Splash - contenedor base sin color propio
  splashContenedor: {
    flex: 1,
    position: 'relative',
  },
  // Franja amarilla: ocupa el 50% superior (igual que la bandera real)
  franjaAmarilla: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    backgroundColor: '#FFCC00',
  },
  // Franja azul: ocupa el 25% del medio
  franjaAzul: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: '25%',
    backgroundColor: '#003DA5',
  },
  // Franja roja: ocupa el 25% inferior
  franjaRoja: {
    position: 'absolute',
    top: '75%',
    left: 0,
    right: 0,
    height: '25%',
    backgroundColor: '#CC0000',
  },
  // Overlay que centra el logo encima de las franjas
  splashOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  splashLogo: {
    width: 200,
    height: 200,
    marginBottom: 24,
  },
  splashTexto: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: '#000000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  splashSubtexto: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 8,
    textShadowColor: '#000000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  // Home
  contenedor: {
    flex: 1,
    backgroundColor: '#EEF2FF',
  },
  encabezado: {
    backgroundColor: '#003DA5',
    paddingVertical: 18,
    alignItems: 'center',
  },
  encabezadoTexto: {
    color: '#FFCC00',
    fontSize: 22,
    fontWeight: 'bold',
  },
  scroll: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },

  // Tarjeta de datos
  tarjeta: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 28,
    elevation: 4,
    shadowColor: '#003DA5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  tarjetaTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003DA5',
    marginBottom: 14,
    borderBottomWidth: 2,
    borderBottomColor: '#FFCC00',
    paddingBottom: 8,
  },
  datoDatos: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
    lineHeight: 22,
  },

  // Botón
  boton: {
    backgroundColor: '#FFCC00',
    paddingVertical: 16,
    paddingHorizontal: 44,
    borderRadius: 50,
    elevation: 4,
  },
  botonTexto: {
    color: '#003DA5',
    fontSize: 18,
    fontWeight: 'bold',
  },
});