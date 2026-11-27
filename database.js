
import 'react-native-get-random-values';
import * as SQLite from 'expo-sqlite';
import bcrypt from 'bcryptjs';

export async function conectarBanco() {

const db = await SQLite.openDatabaseAsync('sasaMusic.db');

// Tabela de instrumentos
await db.execAsync(`
CREATE TABLE IF NOT EXISTS instrumentos (
id INTEGER PRIMARY KEY AUTOINCREMENT,
titulo TEXT NOT NULL,
link TEXT,
descricao TEXT NOT NULL,
imagem TEXT
);
`);

// Verificar se a coluna link já existe
const colunas = await db.getAllAsync(
'PRAGMA table_info(instrumentos)'
);

const possuiLink = colunas.some(
coluna => coluna.name === 'link'
);

if (!possuiLink) {

await db.execAsync(
'ALTER TABLE instrumentos ADD COLUMN link TEXT'
);

// Recuperar cadastros antigos
await db.execAsync(`
UPDATE instrumentos
SET link = descricao,
descricao = imagem,
imagem = NULL
WHERE descricao LIKE 'http%'
AND imagem IS NOT NULL
AND imagem NOT IN (
'violao',
'piano',
'bateria',
'violino',
'trompete',
'saxofone'
);
`);
}

// Tabela de usuários
await db.execAsync(`
CREATE TABLE IF NOT EXISTS usuarios (
id INTEGER PRIMARY KEY AUTOINCREMENT,
nome TEXT NOT NULL,
email TEXT NOT NULL COLLATE NOCASE UNIQUE,
senhaHash TEXT NOT NULL
);
`);

return db;
}

// ==================================
// FUNÇÕES DOS INSTRUMENTOS
// ==================================

export async function inserirInstrumento(
titulo,
link,
descricao,
imagem = null
) {

const db = await conectarBanco();

await db.runAsync(
`INSERT INTO instrumentos
(titulo, link, descricao, imagem)
VALUES (?, ?, ?, ?)`,
titulo,
link,
descricao,
imagem
);
}

export async function listarInstrumentos() {

const db = await conectarBanco();

return await db.getAllAsync(
'SELECT * FROM instrumentos ORDER BY id ASC'
);
}

export async function cadastrarInstrumentosIniciais() {

const db = await conectarBanco();

const existentes = await db.getAllAsync(
'SELECT id FROM instrumentos LIMIT 1'
);

if (existentes.length === 0) {

const instrumentosIniciais = [
{
titulo: 'Violão',
descricao: 'Instrumento de cordas muito utilizado em diversos estilos musicais.',
imagem: 'violao'
},
{
titulo: 'Piano',
descricao: 'Instrumento de teclas que produz sons por meio de cordas acionadas por martelos.',
imagem: 'piano'
},
{
titulo: 'Bateria',
descricao: 'Instrumento de percussão formado por diferentes tambores e pratos.',
imagem: 'bateria'
},
{
titulo: 'Violino',
descricao: 'Instrumento de cordas tocado com um arco, muito utilizado na música clássica e em outros estilos musicais.',
imagem: 'violino'
},
{
titulo: 'Trompete',
descricao: 'Instrumento de sopro de metal conhecido por seu som forte e brilhante.',
imagem: 'trompete'
},
{
titulo: 'Saxofone',
descricao: 'Instrumento de sopro geralmente feito de metal, muito utilizado no jazz, no pop e em outros estilos musicais.',
imagem: 'saxofone'
}
];

for (const instrumento of instrumentosIniciais) {

await inserirInstrumento(
instrumento.titulo,
'',
instrumento.descricao,
instrumento.imagem
);

}
}
}

export async function atualizarInstrumento(
id,
titulo,
link,
descricao,
imagem
) {

const db = await conectarBanco();

await db.runAsync(
`UPDATE instrumentos
SET titulo = ?,
link = ?,
descricao = ?,
imagem = ?
WHERE id = ?`,
titulo,
link,
descricao,
imagem,
id
);
}

export async function excluirInstrumento(id) {

const db = await conectarBanco();

await db.runAsync(
'DELETE FROM instrumentos WHERE id = ?',
id
);
}

// ==================================
// FUNÇÕES DOS USUÁRIOS
// ==================================

export async function cadastrarUsuario(nome, email, senha) {

const db = await conectarBanco();

const emailFormatado = email.trim().toLowerCase();

// Verificar se o e-mail já existe
const usuarioExistente = await db.getFirstAsync(
'SELECT id FROM usuarios WHERE email = ?',
emailFormatado
);

if (usuarioExistente) {
return {
sucesso: false,
mensagem: 'Este e-mail já está cadastrado.'
};
}

// Gerar salt e hash da senha
const salt = await bcrypt.genSalt(10);
const senhaHash = await bcrypt.hash(senha, salt);

await db.runAsync(
`INSERT INTO usuarios (nome, email, senhaHash)
VALUES (?, ?, ?)`,
nome.trim(),
emailFormatado,
senhaHash
);

return {
sucesso: true
};
}

export async function fazerLogin(email, senha) {

const db = await conectarBanco();

const emailFormatado = email.trim().toLowerCase();

const usuario = await db.getFirstAsync(
'SELECT * FROM usuarios WHERE email = ?',
emailFormatado
);

if (!usuario) {
return null;
}

const senhaCorreta = await bcrypt.compare(
senha,
usuario.senhaHash
);

if (!senhaCorreta) {
return null;
}

return {
id: usuario.id,
nome: usuario.nome,
email: usuario.email
};
}