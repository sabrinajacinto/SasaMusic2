import React, { useState } from 'react';

import {
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
Alert,
KeyboardAvoidingView,
Platform
} from 'react-native';

import { fazerLogin } from '../database';

export default function Login({ onLogin, onCadastro }) {

const [email, setEmail] = useState('');
const [senha, setSenha] = useState('');

async function entrar() {

if (!email.trim() || !senha) {
Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
return;
}

try {

const usuario = await fazerLogin(email, senha);

if (usuario) {
onLogin(usuario);
} else {
Alert.alert(
'Erro no login',
'E-mail ou senha incorretos.'
);
}

} catch (erro) {
console.log('Erro ao fazer login:', erro);
Alert.alert('Erro', 'Não foi possível realizar o login.');
}
}

return (

<KeyboardAvoidingView
style={styles.container}
behavior={Platform.OS === 'ios' ? 'padding' : undefined}
>

<View style={styles.conteudo}>

<Text style={styles.logo}>♫</Text>

<Text style={styles.titulo}>Sasa Music</Text>

<Text style={styles.subtitulo}>
Entre para descobrir o mundo da música!
</Text>

<TextInput
style={styles.input}
placeholder="E-mail"
value={email}
onChangeText={setEmail}
keyboardType="email-address"
autoCapitalize="none"
/>

<TextInput
style={styles.input}
placeholder="Senha"
value={senha}
onChangeText={setSenha}
secureTextEntry
/>

<TouchableOpacity
style={styles.botao}
onPress={entrar}
>
<Text style={styles.textoBotao}>Entrar</Text>
</TouchableOpacity>

<View style={styles.linhaCadastro}>
<Text style={styles.textoCadastro}>
Ainda não tem uma conta?
</Text>

<TouchableOpacity onPress={onCadastro}>
<Text style={styles.linkCadastro}>
Criar conta
</Text>
</TouchableOpacity>
</View>

</View>

</KeyboardAvoidingView>

);
}

const styles = StyleSheet.create({

container: {
flex: 1,
backgroundColor: '#F8F5FF',
justifyContent: 'center',
padding: 25
},

conteudo: {
alignItems: 'center'
},

logo: {
fontSize: 65,
color: '#673ab7',
marginBottom: 5
},

titulo: {
fontSize: 32,
fontWeight: 'bold',
color: '#673ab7'
},

subtitulo: {
fontSize: 15,
color: '#666',
marginTop: 8,
marginBottom: 35,
textAlign: 'center'
},

input: {
width: '100%',
backgroundColor: '#FFFFFF',
borderWidth: 1,
borderColor: '#D8CBEF',
borderRadius: 12,
padding: 15,
marginBottom: 15,
fontSize: 16
},

botao: {
backgroundColor: '#673ab7',
width: '100%',
padding: 16,
borderRadius: 12,
alignItems: 'center',
marginTop: 10
},

textoBotao: {
color: '#FFFFFF',
fontSize: 17,
fontWeight: 'bold'
},

linhaCadastro: {
flexDirection: 'row',
marginTop: 25,
alignItems: 'center'
},

textoCadastro: {
color: '#666',
marginRight: 5
},

linkCadastro: {
color: '#673ab7',
fontWeight: 'bold'
}

});
