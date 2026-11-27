import React, { useState } from 'react';

import {
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
Alert,
ScrollView
} from 'react-native';

import { cadastrarUsuario } from '../database';

export default function Cadastro({ onVoltar }) {

const [nome, setNome] = useState('');
const [email, setEmail] = useState('');
const [senha, setSenha] = useState('');
const [confirmarSenha, setConfirmarSenha] = useState('');

async function cadastrar() {

if (
!nome.trim() ||
!email.trim() ||
!senha ||
!confirmarSenha
) {
Alert.alert('Atenção', 'Preencha todos os campos.');
return;
}

if (!/\S+@\S+\.\S+/.test(email.trim())) {
Alert.alert('Atenção', 'Informe um e-mail válido.');
return;
}

if (senha !== confirmarSenha) {
Alert.alert('Atenção', 'As senhas não são iguais.');
return;
}

if (senha.length < 6) {
Alert.alert(
'Atenção',
'A senha precisa ter pelo menos 6 caracteres.'
);
return;
}

try {

const resultado = await cadastrarUsuario(
nome,
email,
senha
);

if (!resultado.sucesso) {
Alert.alert('Cadastro', resultado.mensagem);
return;
}

Alert.alert(
'Cadastro realizado!',
'Sua conta foi criada. Agora faça login.',
[
{
text: 'OK',
onPress: onVoltar
}
]
);

} catch (erro) {
console.log('Erro ao cadastrar:', erro);

Alert.alert(
'Erro no cadastro',
String(erro?.message || erro)
);
}
}

return (

<ScrollView
style={styles.container}
contentContainerStyle={styles.conteudo}
keyboardShouldPersistTaps="handled"
>

<Text style={styles.logo}>♫</Text>

<Text style={styles.titulo}>Criar conta</Text>

<Text style={styles.subtitulo}>
Faça seu cadastro no Sasa Music!
</Text>

<TextInput
style={styles.input}
placeholder="Nome completo"
value={nome}
onChangeText={setNome}
/>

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
placeholder="Senha (mínimo 6 caracteres)"
value={senha}
onChangeText={setSenha}
secureTextEntry
/>

<TextInput
style={styles.input}
placeholder="Confirmar senha"
value={confirmarSenha}
onChangeText={setConfirmarSenha}
secureTextEntry
/>

<TouchableOpacity
style={styles.botao}
onPress={cadastrar}
>
<Text style={styles.textoBotao}>Cadastrar</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.botaoVoltar}
onPress={onVoltar}
>
<Text style={styles.textoVoltar}>
Voltar para o login
</Text>
</TouchableOpacity>

</ScrollView>

);
}

const styles = StyleSheet.create({

container: {
flex: 1,
backgroundColor: '#F8F5FF'
},

conteudo: {
flexGrow: 1,
justifyContent: 'center',
alignItems: 'center',
padding: 25
},

logo: {
fontSize: 60,
color: '#673ab7'
},

titulo: {
fontSize: 30,
fontWeight: 'bold',
color: '#673ab7',
marginTop: 5
},

subtitulo: {
fontSize: 15,
color: '#666',
marginTop: 8,
marginBottom: 30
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
marginTop: 8
},

textoBotao: {
color: '#FFFFFF',
fontSize: 17,
fontWeight: 'bold'
},

botaoVoltar: {
marginTop: 22,
padding: 10
},

textoVoltar: {
color: '#673ab7',
fontSize: 15,
fontWeight: 'bold'
}

});
