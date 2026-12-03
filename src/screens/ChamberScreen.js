
import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    Image,
    ActivityIndicator,
    ImageBackground
} from 'react-native';

import { useSelector } from 'react-redux';
import { Feather, AntDesign } from '@expo/vector-icons';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

const DADOS_CAMARA = {
    endereco: 'Rua Joaquim Bento Cavalcante, 620 - Grilo, Caucaia - CE',
    email: 'delegcmc@outlook.com',
    telefones: '(85) 3342-1021',
    legislatura: '2025 - 2028'
};

function encontrarPresidente(vereadores = []) {
    return vereadores.find(vereador =>
        /presidente/i.test(vereador.cargo || '')
    ) || vereadores.find(vereador =>
        /tanilo menezes/i.test(vereador.nome || '')
    );
}

export default function ChamberScreen({ navigation }) {
    const councilorsData = useSelector(
        state => state.vereadores.data
    );

    const loading = useSelector(
        state => state.vereadores.loading
    );

    const vereadores = Array.isArray(councilorsData)
        ? councilorsData
        : [];

    const presidente = encontrarPresidente(vereadores);

    return (
        <View style={globalStyles.container}>
            <Header
                title={strings.ChamberName}
                subtitle={strings.headerSubtitle}
                titleColor={colors.primary}
            />

            <ImageBackground
                style={globalStyles.elevatedContent}
                source={require('../../assets/background_image.png')}
            >
                <View style={globalStyles.backgroundImageTransparency}>
                    <CloseSubheader
                        onPress={() => navigation.goBack()}
                    />

                    {loading ? (
                        <View style={styles.loading}>
                            <ActivityIndicator
                                size={40}
                                color={colors.primary}
                            />
                        </View>
                    ) : (
                        <ScrollView
                            style={globalStyles.scrollView}
                            contentContainerStyle={
                                globalStyles.contentContainerScrollView
                            }
                            showsVerticalScrollIndicator={false}
                        >
                            {presidente && (
                                <View style={globalStyles.itemContainer}>
                                    <View style={styles.presidentContainer}>
                                        {presidente.imagem ? (
                                            <Image
                                                source={{
                                                    uri: presidente.imagem
                                                }}
                                                resizeMode="cover"
                                                style={styles.presidentImage}
                                            />
                                        ) : (
                                            <View style={styles.imagePlaceholder}>
                                                <Feather
                                                    name="user"
                                                    size={45}
                                                    color={colors.secondary}
                                                />
                                            </View>
                                        )}

                                        <View style={styles.presidentInfo}>
                                            <Text style={globalStyles.text}>
                                                Presidente
                                            </Text>

                                            <Text style={globalStyles.title}>
                                                {presidente.nome}
                                            </Text>

                                            <View style={styles.separator} />

                                            <Text style={globalStyles.text}>
                                                Partido:
                                            </Text>

                                            <Text style={globalStyles.title}>
                                                {presidente.partido || 'Não informado'}
                                            </Text>

                                            <Text style={[
                                                globalStyles.text,
                                                styles.marginTop
                                            ]}>
                                                Mandato:
                                            </Text>

                                            <Text style={globalStyles.title}>
                                                {presidente.legislatura || DADOS_CAMARA.legislatura}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
                            )}

                            <View style={[
                                globalStyles.itemContainer,
                                styles.center
                            ]}>
                                <Feather
                                    name="map-pin"
                                    size={40}
                                    color={colors.secondary}
                                />

                                <Text style={[
                                    globalStyles.text,
                                    styles.infoText
                                ]}>
                                    {DADOS_CAMARA.endereco}
                                </Text>
                            </View>

                            <View style={[
                                globalStyles.itemContainer,
                                styles.center
                            ]}>
                                <AntDesign
                                    name="contacts"
                                    size={40}
                                    color={colors.secondary}
                                />

                                <Text style={[
                                    globalStyles.text,
                                    styles.infoText
                                ]}>
                                    {DADOS_CAMARA.email}
                                </Text>

                                <Text style={[
                                    globalStyles.text,
                                    styles.infoText
                                ]}>
                                    {DADOS_CAMARA.telefones}
                                </Text>
                            </View>
                        </ScrollView>
                    )}
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },

    presidentContainer: {
        flexDirection: 'row'
    },

    presidentImage: {
        height: 160,
        width: 120,
        marginRight: 15
    },

    imagePlaceholder: {
        height: 160,
        width: 120,
        marginRight: 15,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#E5EAE6'
    },

    presidentInfo: {
        flex: 1
    },

    separator: {
        width: '55%',
        height: 1,
        backgroundColor: '#F5F5F5',
        marginTop: 8,
        marginBottom: 8
    },

    marginTop: {
        marginTop: 6
    },

    center: {
        alignItems: 'center'
    },

    infoText: {
        marginTop: 10,
        textAlign: 'center'
    }
});
