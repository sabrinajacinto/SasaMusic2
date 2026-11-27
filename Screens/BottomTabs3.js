import React, { useState } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

export default function BottomTabs3() {

  const [vozAtiva, setVozAtiva] = useState(true);

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        ⚙️ Configurações
      </Text>

      <Text style={styles.texto}>
        Personalize sua experiência no sasaMusic.
      </Text>

      <View style={styles.opcao}>

        <Text style={styles.textoOpcao}>
           Voz dos instrumentos
        </Text>

    <Pressable
  style={[
    styles.botaoVoz,
    { backgroundColor: vozAtiva ? '#E91E63' : '#9E9E9E' }
  ]}
  onPress={() => {
    setVozAtiva(!vozAtiva);
  }}
>
  <Text style={styles.status}>
    {vozAtiva ? 'Ativada' : 'Desativada'}
  </Text>
</Pressable>

      </View>

      <View style={styles.opcao}>

        <Text style={styles.textoOpcao}>
          🎵 Versão do aplicativo
        </Text>

        <Text style={styles.status}>
          sasaMusic 1.0
        </Text>

      </View>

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

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center'
  },

  opcao: {
    backgroundColor: '#F8BBD0',
    width: 320,
    padding: 18,
    borderRadius: 15,
    marginVertical: 8
  },

  textoOpcao: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  botaoVoz: {
    backgroundColor: '#E91E63',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginTop: 10,
    alignSelf: 'center'
  },

  status: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 5
  },

  texto: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 15
  }

});