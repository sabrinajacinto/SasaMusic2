
import React, { useEffect, useState } from 'react';

import {
View,
Text,
FlatList,
Image,
Pressable,
StyleSheet,
TextInput,
Alert,
Linking
} from 'react-native';

import * as Speech from 'expo-speech';

import {
cadastrarInstrumentosIniciais,
inserirInstrumento,
listarInstrumentos,
atualizarInstrumento,
excluirInstrumento
} from '../database';

// Imagens dos instrumentos
const imagens = {
violao: require('../assets/violao.jpeg'),
piano: require('../assets/piano.jpg'),
bateria: require('../assets/bateria.jpg'),
violino: require('../assets/violino.jpg'),
trompete: require('../assets/trompete.jpg'),
saxofone: require('../assets/saxofone.jpg')
};

export default function Drawer1() {

const [instrumentos, setInstrumentos] = useState([]);

const [titulo, setTitulo] = useState('');
const [link, setLink] = useState('');
const [descricao, setDescricao] = useState('');

const [idEdicao, setIdEdicao] = useState(null);
const [imagemEdicao, setImagemEdicao] = useState(null);

// Carregar instrumentos do banco
async function carregarInstrumentos() {
try {
await cadastrarInstrumentosIniciais();

const dados = await listarInstrumentos();

setInstrumentos(dados);

} catch (erro) {
console.log('Erro ao carregar instrumentos:', erro);
}
}

useEffect(() => {
carregarInstrumentos();
}, []);

// Limpar formulário
function limparFormulario() {
setTitulo('');
setLink('');
setDescricao('');
setIdEdicao(null);
setImagemEdicao(null);
}

// Verificar se o link é válido
function verificarLink(texto) {
return /^https?:\/\/\S+$/i.test(texto);
}

// Cadastrar ou atualizar instrumento
async function salvarInstrumento() {

if (
!titulo.trim() ||
!link.trim() ||
!descricao.trim()
) {
Alert.alert(
'Atenção',
'Preencha o nome do instrumento, o link da música e a descrição.'
);
return;
}

if (!verificarLink(link.trim())) {
Alert.alert(
'Link inválido',
'Insira um link completo começando com https:// ou http://.'
);
return;
}

try {

if (idEdicao !== null) {

await atualizarInstrumento(
idEdicao,
titulo.trim(),
link.trim(),
descricao.trim(),
imagemEdicao
);

Alert.alert(
'Sucesso!',
'Música e instrumento atualizados com sucesso!'
);

} else {

await inserirInstrumento(
titulo.trim(),
link.trim(),
descricao.trim()
);

Alert.alert(
'Sucesso!',
'Música e instrumento adicionados com sucesso!'
);
}

limparFormulario();

await carregarInstrumentos();

} catch (erro) {
console.log('Erro ao salvar:', erro);

Alert.alert(
'Erro',
'Não foi possível salvar os dados.'
);
}
}

// Preparar edição
function editarInstrumento(item) {
setIdEdicao(item.id);
setTitulo(item.titulo);
setLink(item.link || '');
setDescricao(item.descricao);
setImagemEdicao(item.imagem);
}

// Excluir instrumento
function confirmarExclusao(id) {

Alert.alert(
'Excluir instrumento',
'Deseja realmente excluir este cadastro?',
[
{
text: 'Cancelar',
style: 'cancel'
},
{
text: 'Excluir',
style: 'destructive',

onPress: async () => {
try {
await excluirInstrumento(id);

await carregarInstrumentos();

Alert.alert(
'Sucesso!',
'Instrumento excluído com sucesso!'
);

} catch (erro) {
console.log('Erro ao excluir:', erro);

Alert.alert(
'Erro',
'Não foi possível excluir.'
);
}
}
}
]
);
}

// Speech lê SOMENTE a descrição
function falarDescricao(item) {

Speech.stop();

const texto = item.descricao;

if (!texto || !texto.trim()) {
Alert.alert(
'Atenção',
'Não existe descrição cadastrada.'
);
return;
}

Speech.speak(texto, {
language: 'pt-BR',
volume: 1.0,
rate: 0.9
});
}

// Abrir link da música
async function abrirMusica(item) {

if (!item.link) {
Alert.alert(
'Link não cadastrado',
'Este instrumento ainda não possui uma música.'
);
return;
}

try {
await Linking.openURL(item.link);

} catch (erro) {
console.log('Erro ao abrir música:', erro);

Alert.alert(
'Erro',
'Não foi possível abrir o link da música.'
);
}
}

return (

<View style={styles.container}>

<FlatList
data={instrumentos}
keyExtractor={item => String(item.id)}
keyboardShouldPersistTaps="handled"

ListHeaderComponent={

<View style={styles.formulario}>

<Text style={styles.tituloFormulario}>
{idEdicao !== null
? 'Editar instrumento'
: 'Cadastrar instrumento'}
</Text>

<TextInput
style={styles.input}
placeholder="Nome do instrumento"
value={titulo}
onChangeText={setTitulo}
/>

<TextInput
style={styles.input}
placeholder="Link da música ou vídeo"
value={link}
onChangeText={setLink}
autoCapitalize="none"
keyboardType="url"
/>

<TextInput
style={[styles.input, styles.inputDescricao]}
placeholder="Descrição do instrumento"
value={descricao}
onChangeText={setDescricao}
multiline
/>

<Pressable
style={styles.botaoSalvar}
onPress={salvarInstrumento}
>
<Text style={styles.textoBotao}>
{idEdicao !== null
? 'Salvar alterações'
: 'Cadastrar instrumento'}
</Text>
</Pressable>

{idEdicao !== null && (

<Pressable
style={styles.botaoCancelar}
onPress={limparFormulario}
>
<Text style={styles.textoBotao}>
Cancelar edição
</Text>
</Pressable>

)}

<Text style={styles.subtitulo}>
Instrumentos cadastrados
</Text>

</View>
}

renderItem={({ item }) => (

<View style={styles.item}>

{imagens[item.imagem] && (

<Image
source={imagens[item.imagem]}
style={styles.imagem}
/>

)}

{/* Nome grande do instrumento */}
<Text style={styles.titulo}>
{item.titulo}
</Text>

{/* Link abaixo do nome */}
{item.link ? (

<Pressable
onPress={() => abrirMusica(item)}
>
<Text style={styles.textoLink}>
▶ {item.link}
</Text>
</Pressable>

) : (

<Text style={styles.linkAusente}>
Nenhum link cadastrado
</Text>

)}

{/* Descrição cadastrada */}
<Text style={styles.descricao}>
{item.descricao}
</Text>

{/* Speech lê apenas a descrição */}
<Pressable
style={styles.botaoSpeech}
onPress={() => falarDescricao(item)}
>
<Text style={styles.textoSpeech}>
🔊 Ouvir descrição
</Text>
</Pressable>

{/* Editar e excluir */}
<View style={styles.acoes}>

<Pressable
style={styles.botaoEditar}
onPress={() => editarInstrumento(item)}
>
<Text style={styles.textoBotao}>
Editar
</Text>
</Pressable>

<Pressable
style={styles.botaoExcluir}
onPress={() => confirmarExclusao(item.id)}
>
<Text style={styles.textoBotao}>
Excluir
</Text>
</Pressable>

</View>

</View>

)}

ListEmptyComponent={
<Text style={styles.textoAjuda}>
Nenhum instrumento cadastrado.
</Text>
}

/>

</View>
);
}

const styles = StyleSheet.create({

container: {
flex: 1,
backgroundColor: '#FFF5F8',
padding: 10
},

formulario: {
backgroundColor: '#FCE4EC',
padding: 15,
borderRadius: 15,
marginBottom: 15
},

tituloFormulario: {
fontSize: 21,
fontWeight: 'bold',
textAlign: 'center',
marginBottom: 12
},

input: {
backgroundColor: '#FFFFFF',
borderWidth: 1,
borderColor: '#E8A7BC',
borderRadius: 10,
padding: 12,
marginBottom: 10,
fontSize: 15
},

inputDescricao: {
minHeight: 80,
textAlignVertical: 'top'
},

subtitulo: {
fontSize: 19,
fontWeight: 'bold',
textAlign: 'center',
marginTop: 18
},

item: {
backgroundColor: '#F8BBD0',
padding: 15,
marginVertical: 8,
width: '100%',
borderRadius: 15
},

imagem: {
width: 100,
height: 100,
borderRadius: 10,
alignSelf: 'center'
},

titulo: {
fontSize: 26,
fontWeight: 'bold',
marginTop: 10,
marginBottom: 8,
textAlign: 'center'
},

textoLink: {
color: '#7B1FA2',
fontSize: 15,
fontWeight: 'bold',
textAlign: 'center',
marginVertical: 10,
textDecorationLine: 'underline'
},

linkAusente: {
color: '#66505A',
textAlign: 'center',
marginVertical: 10,
fontSize: 13
},

descricao: {
fontSize: 15,
textAlign: 'center',
lineHeight: 22,
marginTop: 5
},

botaoSpeech: {
padding: 12,
alignItems: 'center'
},

textoSpeech: {
color: '#7B1FA2',
fontSize: 17,
fontWeight: 'bold',
textDecorationLine: 'underline'
},

textoAjuda: {
fontSize: 12,
textAlign: 'center',
marginVertical: 8
},

acoes: {
flexDirection: 'row',
justifyContent: 'space-around',
marginTop: 12
},

botaoSalvar: {
backgroundColor: '#AD1457',
padding: 13,
borderRadius: 10,
alignItems: 'center'
},

botaoCancelar: {
backgroundColor: '#8E8E8E',
padding: 12,
borderRadius: 10,
alignItems: 'center',
marginTop: 8
},

botaoEditar: {
backgroundColor: '#8E24AA',
padding: 10,
borderRadius: 8,
width: '45%',
alignItems: 'center'
},

botaoExcluir: {
backgroundColor: '#C62828',
padding: 10,
borderRadius: 8,
width: '45%',
alignItems: 'center'
},

textoBotao: {
color: '#FFFFFF',
fontWeight: 'bold',
textAlign: 'center'
}

});
