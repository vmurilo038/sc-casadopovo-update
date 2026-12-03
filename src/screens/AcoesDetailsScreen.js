
import React from 'react';

import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    Linking,
    Alert,
    ImageBackground
} from 'react-native';

import { Entypo, FontAwesome5 } from '@expo/vector-icons';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

export default function AcoesDetailsScreen(props) {
    const acao = props.route.params?.acao;

    if (!acao) {
        return (
            <View style={globalStyles.container}>
                <Text style={globalStyles.text}>
                    Ação não encontrada.
                </Text>
            </View>
        );
    }

    const abrirPublicacao = async () => {
        try {
            const suportado = await Linking.canOpenURL(acao.link);

            if (!suportado) {
                Alert.alert(
                    'Erro',
                    'Não foi possível abrir a publicação.'
                );
                return;
            }

            await Linking.openURL(acao.link);
        } catch (error) {
            console.log('Erro ao abrir publicação:', error);

            Alert.alert(
                'Erro',
                'Não foi possível abrir a publicação oficial.'
            );
        }
    };

    return (
        <View style={globalStyles.container}>
            <Header
                title={strings.townHallName}
                subtitle={strings.headerSubtitle}
                titleColor={colors.primary}
            />

            <ImageBackground
                style={globalStyles.elevatedContent}
                source={require('../../assets/background_image.png')}
            >
                <View style={globalStyles.backgroundImageTransparency}>
                    <CloseSubheader
                        onPress={() => props.navigation.goBack()}
                    />

                    <ScrollView
                        style={{ width: '100%' }}
                        contentContainerStyle={{
                            flexGrow: 1,
                            paddingHorizontal: 15,
                            paddingBottom: 25
                        }}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={globalStyles.itemContainer}>
                            <View style={styles.tipoContainer}>
                                <Text style={styles.tipo}>
                                    {acao.tipo}
                                </Text>
                            </View>

                            <Text style={styles.titulo}>
                                {acao.titulo}
                            </Text>
                        </View>

                        <View style={globalStyles.itemContainer}>
                            <Text style={styles.label}>
                                Vereador responsável
                            </Text>

                            <Text style={styles.valor}>
                                {acao.vereador}
                            </Text>

                            <View style={styles.divider} />

                            <Text style={styles.label}>
                                Data da publicação
                            </Text>

                            <Text style={styles.valor}>
                                {acao.data}
                            </Text>

                            {!!acao.numero && (
                                <>
                                    <View style={styles.divider} />

                                    <Text style={styles.label}>
                                        Número
                                    </Text>

                                    <Text style={styles.valor}>
                                        {acao.numero}
                                    </Text>
                                </>
                            )}
                        </View>

                        <View style={globalStyles.itemContainer}>
                            <Text style={styles.label}>
                                Descrição da ação
                            </Text>

                            <Text style={styles.descricao}>
                                {acao.descricao}
                            </Text>
                        </View>

                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={abrirPublicacao}
                            style={{
                                ...globalStyles.button,
                                flexDirection: 'row',
                                marginTop: 5
                            }}
                        >
                            <FontAwesome5
                                name="external-link-alt"
                                size={18}
                                color={globalStyles.buttonText.color}
                            />

                            <Text
                                style={{
                                    ...globalStyles.buttonText,
                                    marginLeft: 10
                                }}
                            >
                                VER PUBLICAÇÃO OFICIAL
                            </Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    tipoContainer: {
        alignSelf: 'flex-start',
        backgroundColor: '#EEF2EF',
        borderRadius: 5,
        paddingVertical: 6,
        paddingHorizontal: 10
    },

    tipo: {
        fontSize: 12,
        fontWeight: 'bold',
        color: colors.primary
    },

    titulo: {
        fontSize: 19,
        fontWeight: 'bold',
        color: colors.primary,
        marginTop: 15
    },

    label: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#777',
        marginBottom: 5
    },

    valor: {
        fontSize: 16,
        color: colors.primary
    },

    descricao: {
        fontSize: 15,
        color: '#444',
        lineHeight: 24,
        textAlign: 'justify',
        marginTop: 10
    },

    divider: {
        height: 1,
        backgroundColor: '#EEEEEE',
        marginVertical: 15
    }
});
