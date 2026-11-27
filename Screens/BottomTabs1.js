import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

import { createDrawerNavigator } from '@react-navigation/drawer';

import Drawer1 from './Drawer1';
import Drawer2 from './Drawer2';

const Drawer = createDrawerNavigator();

function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.container}>

  <Text style={styles.titulo}>
  SasaMusic 🎵
  </Text>

  <Text style={styles.subtitulo}>
    Explore o universo dos instrumentos musicais
  </Text>

  <View style={styles.card}>

    <Text style={styles.cardTexto}>
      Conheça diferentes instrumentos,
      veja suas características e ouça
      suas informações.
    </Text>

  </View>

  <Text style={styles.secao}>
    Instrumentos
  </Text>

  <View style={styles.instrumentos}>

    <Text style={styles.instrumento}>
       Violão
    </Text>

    <Text style={styles.instrumento}>
       Piano
    </Text>

    <Text style={styles.instrumento}>
      Bateria
    </Text>

  </View>

  <Text style={styles.instrucao}>
    Abra o menu ☰ para começar a explorar
  </Text>

</View>
    </View>
  );
}

export default function BottomTabs1() {

  return (

    <Drawer.Navigator
      initialRouteName="Home"
    >

      <Drawer.Screen
        name="Home"
        component={Home}
        options={{
          title: 'Home'
        }}
      />

      <Drawer.Screen
        name="Drawer1"
        component={Drawer1}
        options={{
          title: 'Instrumentos'
        }}
      />

      <Drawer.Screen
        name="Drawer2"
        component={Drawer2}
        options={{
          title: 'Sobre o tema'
        }}
      />

    </Drawer.Navigator>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FCE4EC'
  },
titulo: {
  fontSize: 36,
  fontWeight: 'bold',
  marginBottom: 15,
  textAlign: 'center'
},

subtitulo: {
  fontSize: 18,
  textAlign: 'center',
  marginBottom: 30
},

instrum: {
  fontSize: 45,
  marginBottom: 30
},

instrucao: {
  fontSize: 17,
  textAlign: 'center',
  fontWeight: 'bold'
},
titulo: {
  fontSize: 30,
  fontWeight: 'bold',
  marginBottom: 8
},

subtitulo: {
  fontSize: 17,
  textAlign: 'center',
  marginBottom: 25
},

card: {
  backgroundColor: '#F8BBD0',
  width: '90%',
  padding: 20,
  borderRadius: 15,
  marginBottom: 25
},

cardTexto: {
  fontSize: 16,
  textAlign: 'center',
  lineHeight: 23
},

secao: {
  fontSize: 20,
  fontWeight: 'bold',
  marginBottom: 15
},

instrumentos: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  width: '100%',
  marginBottom: 30
},

instrumento: {
  fontSize: 15,
  textAlign: 'center'
},

instrucao: {
  fontSize: 14,
  textAlign: 'center'
},
  texto: {
    fontSize: 24,
    textAlign: 'center'
    }

});