import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet
} from 'react-native';

export default function BottomTabs2() {

  return (

    <View style={styles.container}>
      <Text style={styles.titulo}>
  SasasaMusic 🎵
</Text>
<Image
  source={require('../assets/sasa.jpeg')}
  style={styles.foto}
/>

<View style={styles.caixaDados}>
<View style={styles.caixaDados}>

  <Text style={styles.nome}>
    Sabrina Irigoi Jacinto
  </Text>

  <Text style={styles.info}>
    RA: 20241BG.INF_I0012
  </Text>

  <Text style={styles.info}>
    Desenvolvimento de Dispositivos Móveis
  </Text>

  <Text style={styles.descricao}>
    O SasaMusic é um aplicativo sobre instrumentos musicais,
    desenvolvido para apresentar informações sobre diferentes
    instrumentos de forma simples e interativa.
  </Text>

</View>

</View>

    </View>

  );
}

const styles = StyleSheet.create({

 container: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
  backgroundColor: '#F8BBD0'
},
foto: {
  width: 140,
  height: 140,
  borderRadius: 70,
  marginBottom: 15
},
titulo: {
  fontSize: 30,
  fontWeight: 'bold',
  marginBottom: 20
},
nome: {
  fontSize: 22,
  fontWeight: 'bold',
  marginBottom: 15,
  color: '#FFFFFF',
  textAlign: 'center'
},
info: {
  fontSize: 16,
  marginBottom: 8,
  color: '#FFFFFF',
  textAlign: 'left',
  width: '100%'
},
descricao: {
  fontSize: 16,
  textAlign: 'left',
  marginTop: 20,
  lineHeight: 24,
  color: '#FFFFFF',
  width: '100%'
},
caixaDados: {
  backgroundColor: '#ff81c6',
  width: '90%',
  padding: 20,
  borderRadius: 18,
  marginTop: 10
},
  texto: {
    fontSize: 24,
    textAlign: 'center'
  }

});