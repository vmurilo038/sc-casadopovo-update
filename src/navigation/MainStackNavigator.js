
import React from 'react';
import { AsyncStorage } from 'react-native';
import { createStackNavigator, HeaderBackButton, TransitionPresets } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import MainMenuScreen from '../screens/MainMenuScreen';
import CityScreen from '../screens/CityScreen';

// Podcast antigo mantido para possível reutilização:
// import PodcastScreen from '../screens/PodcastScreen';

import TVCamaraScreen from '../screens/TVCamaraScreen';

import ServicesScreen from '../screens/ServicesScreen';
import ServicesDetailsScreen from '../screens/ServicesDetailsScreen';
import ChamberScreen from '../screens/ChamberScreen';
import CouncilorsScreen from '../screens/CouncilorsScreen';
import BoardDirectorsScreen from '../screens/BoardDirectorsScreen';
import LRFDetailsScreen from '../screens/LRFDetailsScreen';
import LRFScreen from '../screens/LRFScreen';
import OuvidoriaScreen from '../screens/OuvidoriaScreen';
import ManifestacoesScreen from '../screens/ManifestacoesScreen';
import AcoesScreen from '../screens/AcoesScreen';
import AcoesDetailsScreen from '../screens/AcoesDetailsScreen';
import PontosTuristicosScreen from '../screens/PontosTuristicosScreen';
import PontosTuristicosDetailsScreen from '../screens/PontosTuristicosDetailsScreen';
import NoticiasScreen from '../screens/NoticiasScreen';
import NoticiasDetailsScreen from '../screens/NoticiasDetailsScreen';
import DiarioOficialScreen from '../screens/DiarioOficialScreen';
import DiarioOficialDetailsScreen from '../screens/DiarioOficialDetailsScreen';
import ServicosScreen from '../screens/ServicosScreen';
import RequisitarCNDScreen from '../screens/RequisitarCNDScreen';
import VerificarCNDScreen from '../screens/VerificarCNDScreen';
import CNDsScreen from '../screens/CNDsScreen';
import ImageGalleryScreen from '../screens/ImageGalleryScreen';
import WebViewScreen from '../screens/WebView';
import { colors } from '../config/Constants';

const Stack = createStackNavigator();

export default function MainStackNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'App Confitec Gov'
                })}
                name="MainMenuScreen"
                component={MainMenuScreen}
            />

            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Município',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="CityScreen"
                component={CityScreen}
            />

           
            

            {/* Podcast antigo — rota preservada para reutilização futura:
            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Podcast',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="PodcastScreen"
                component={PodcastScreen}
            />
            */}

            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Carta de Serviços',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="ServicesScreen"
                component={ServicesScreen}
            />

            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Carta de Serviços',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="ServicesDetailsScreen"
                component={ServicesDetailsScreen}
            />

            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Prefeitura',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="ChamberScreen"
                component={ChamberScreen}
            />

            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'LRF',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="LRFScreen"
                component={LRFScreen}
            />

            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Secretarias',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="CouncilorsScreen"
                component={CouncilorsScreen}
            />

            <Stack.Screen
                options={({ navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Gestores Atuais',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="BoardDirectorsScreen"
                component={BoardDirectorsScreen}
            />

            <Stack.Screen
                options={({ route }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: route.params?.relatorio,
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="LRFDetailsScreen"
                component={LRFDetailsScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Ouvidoria',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="OuvidoriaScreen"
                component={OuvidoriaScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Manifestações',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="ManifestacoesScreen"
                component={ManifestacoesScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Ações Gov',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="AcoesScreen"
                component={AcoesScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Pontos Turísticos',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="PontosTuristicosScreen"
                component={PontosTuristicosScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Pontos Turísticos',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="PontosTuristicosDetailsScreen"
                component={PontosTuristicosDetailsScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Notícias',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="NoticiasScreen"
                component={NoticiasScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Notícias',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="NoticiasDetailsScreen"
                component={NoticiasDetailsScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Diário Oficial',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="DiarioOficialScreen"
                component={DiarioOficialScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Diário Oficial',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="DiarioOficialDetailsScreen"
                component={DiarioOficialDetailsScreen}
            />

            <Stack.Screen
                options={() => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Serviços',
                    headerStyle: {
                        backgroundColor: colors.primary
                    }
                })}
                name="ServicosScreen"
                component={ServicosScreen}
            />

            <Stack.Screen
                options={({ route, navigation }) => {
                    return ({
                        headerTintColor: '#FFF',
                        headerTitle: 'Ações Gov',
                        headerStyle: {
                            backgroundColor: colors.primary
                        },
                    });
                }}
                name="AcoesDetailsScreen"
                component={AcoesDetailsScreen}
            />

            <Stack.Screen
                options={({ route, navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Emissão de CND',
                    headerStyle: {
                        backgroundColor: colors.primary
                    },
                    gestureEnabled: false,
                    headerLeft: null,
                    cardOverlayEnabled: true,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                })}
                name="RequisitarCNDScreen"
                component={RequisitarCNDScreen}
            />

            <Stack.Screen
                options={({ route, navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Emissão de CND',
                    headerStyle: {
                        backgroundColor: colors.primary
                    },
                    gestureEnabled: false,
                    headerLeft: null,
                    cardOverlayEnabled: true,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                })}
                name="VerificarCNDScreen"
                component={VerificarCNDScreen}
            />

            <Stack.Screen
                options={({ route, navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Status da CND',
                    headerStyle: {
                        backgroundColor: colors.primary
                    },
                    headerLeft: null,
                    cardOverlayEnabled: true,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                })}
                name="CNDsScreen"
                component={CNDsScreen}
            />

            <Stack.Screen
                options={({ route, navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Status da CND',
                    headerStyle: {
                        backgroundColor: colors.primary
                    },
                    headerLeft: null,
                    cardOverlayEnabled: true,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                })}
                name="ImageGalleryScreen"
                component={ImageGalleryScreen}
            />

            <Stack.Screen
                options={({ route, navigation }) => ({
                    headerTintColor: '#FFF',
                    headerTitle: 'Status da CND',
                    headerStyle: {
                        backgroundColor: colors.primary
                    },
                    headerLeft: null,
                    cardOverlayEnabled: true,
                    ...TransitionPresets.ModalSlideFromBottomIOS
                })}
                name="WebViewScreen"
                component={WebViewScreen}
            />
        </Stack.Navigator>
    );
}
