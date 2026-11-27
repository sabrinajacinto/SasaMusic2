import React, { useState, useEffect } from 'react';

import { NavigationContainer } from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Ionicons from '@expo/vector-icons/Ionicons';

import BottomTabs1 from './Screens/BottomTabs1';
import BottomTabs2 from './Screens/BottomTabs2';
import BottomTabs3 from './Screens/BottomTabs3';

import Login from './Screens/Login';
import Cadastro from './Screens/Cadastro';

import { conectarBanco } from './database';

const Tab = createBottomTabNavigator();

export default function App() {

const [usuario, setUsuario] = useState(null);
const [mostrarCadastro, setMostrarCadastro] = useState(false);
const [carregando, setCarregando] = useState(true);

useEffect(() => {

conectarBanco()
.then(() => {
console.log('Banco conectado!');
setCarregando(false);
})
.catch((erro) => {
console.log('Erro no banco:', erro);
setCarregando(false);
});

}, []);

if (carregando) {
return null;
}

return (

<NavigationContainer>

{!usuario ? (

mostrarCadastro ? (

<Cadastro
onVoltar={() => setMostrarCadastro(false)}
/>

) : (

<Login
onLogin={(dadosUsuario) => setUsuario(dadosUsuario)}
onCadastro={() => setMostrarCadastro(true)}
/>

)

) : (

<Tab.Navigator
initialRouteName="BottomTabs1"

screenOptions={({ route }) => ({

tabBarIcon: ({ focused, color, size }) => {

let iconName;

if (route.name === 'BottomTabs1') {
iconName = focused ? 'home' : 'home-outline';

} else if (route.name === 'BottomTabs2') {
iconName = focused ? 'person' : 'person-outline';

} else if (route.name === 'BottomTabs3') {
iconName = focused ? 'settings' : 'settings-outline';
}

return (
<Ionicons
name={iconName}
size={size}
color={color}
/>
);

},

tabBarActiveTintColor: '#673ab7',
tabBarInactiveTintColor: '#555'

})}
>

<Tab.Screen
name="BottomTabs1"
component={BottomTabs1}
options={{
title: 'Home',
headerShown: false
}}
/>

<Tab.Screen
name="BottomTabs2"
component={BottomTabs2}
options={{
title: 'Apresentação'
}}
/>

<Tab.Screen
name="BottomTabs3"
component={BottomTabs3}
options={{
title: 'Configurações'
}}
/>

</Tab.Navigator>

)}

</NavigationContainer>

);

}