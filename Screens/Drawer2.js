import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';


export default function Drawer2() {


  return (

    <View style={styles.container}>

  <Pressable style={styles.caixa}>

  <Text style={styles.textoCaixa}>
    O que é o aplicativo?
  </Text>

  <Text style={styles.descricaoCaixa}>
    O sasaMusic é um aplicativo criado para explorar o universo dos instrumentos musicais.
  </Text>

</Pressable>

  <Pressable style={styles.caixa}>

  <Text style={styles.textoCaixa}>
    Qual é o tema?
  </Text>

  <Text style={styles.descricaoCaixa}>
    O tema do sasaMusic é o universo dos instrumentos musicais, apresentando diferentes instrumentos e suas características.
  </Text>

</Pressable>

  <Pressable style={styles.caixa}>

  <Text style={styles.textoCaixa}>
    Recursos do aplicativo
  </Text>

  <Text style={styles.descricaoCaixa}>
    O aplicativo possui imagens, uma lista de instrumentos e recurso de voz para tornar a experiência mais interativa.
  </Text>

</Pressable>

</View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FCE4EC'
  },
caixa: {
  backgroundColor: '#F8BBD0',
  width: 320,
  padding: 20,
  borderRadius: 15,
  marginVertical: 10
},
textoCaixa: {
  fontSize: 18,
  fontWeight: 'bold',
  textAlign: 'center'
},
descricaoCaixa: {
  fontSize: 15,
  textAlign: 'center',
  marginTop: 10,
  lineHeight: 22
},
  texto: {
    fontSize: 24,
    textAlign: 'center'
  }

});