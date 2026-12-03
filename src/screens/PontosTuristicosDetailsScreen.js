
import React from 'react';

import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TouchableOpacity,
    Linking,
    Alert,
    ImageBackground,
    Image
} from 'react-native';

import { Entypo } from '@expo/vector-icons';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

export default function PontosTuristicosDetailsScreen(props) {
    const pontoTuristico = props.route.params?.pontoTuristico;

    const abrirLocalizacao = async () => {
        try {
            const endereco = encodeURIComponent(
                `${pontoTuristico.nome}, ${pontoTuristico.localizacao}`
            );

            await Linking.openURL(
                `https://www.google.com/maps/search/?api=1&query=${endereco}`
            );
        } catch (error) {
            Alert.alert(
                'Erro',
                'Não foi possível abrir a localização.'
            );
        }
    };

    if (!pontoTuristico) {
        return (
            <View style={styles.container}>
                <Text>Local turístico não encontrado.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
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
                        contentContainerStyle={styles.content}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.itemContainer}>

                            {pontoTuristico.imagem && (
                                <Image
                                    source={
                                        typeof pontoTuristico.imagem === 'string'
                                            ? { uri: pontoTuristico.imagem }
                                            : pontoTuristico.imagem
                                    }
                                    style={styles.image}
                                    resizeMode="cover"
                                />
                            )}

                            <Text style={styles.category}>
                                {pontoTuristico.categoria?.toUpperCase()}
                            </Text>

                            <Text style={styles.title}>
                                {pontoTuristico.nome}
                            </Text>

                            <View style={styles.divider} />

                            <Text style={styles.sectionTitle}>
                                Sobre o local
                            </Text>

                            <Text style={styles.description}>
                                {pontoTuristico.descricao}
                            </Text>

                            <Text style={styles.sectionTitle}>
                                Localização
                            </Text>

                            <Text style={styles.location}>
                                {pontoTuristico.localizacao}
                            </Text>
                        </View>

                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.button}
                            onPress={abrirLocalizacao}
                        >
                            <Entypo
                                name="location"
                                size={22}
                                color={globalStyles.buttonText.color}
                            />

                            <Text style={globalStyles.buttonText}>
                                Ver localização
                            </Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: colors.backgroudColor,
        alignItems: 'center'
    },

    content: {
        paddingHorizontal: 15,
        paddingBottom: 20
    },

    itemContainer: {
        width: '100%',
        backgroundColor: '#FFF',
        borderRadius: 0,
        padding: 18,
        marginBottom: 15,
        elevation: 2
    },

    image: {
        width: '100%',
        height: 220,
        marginBottom: 18,
        backgroundColor: '#EEE'
    },

    category: {
        color: colors.primary,
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 10
    },

    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 12
    },

    divider: {
        height: 1,
        backgroundColor: '#DDD',
        marginBottom: 18
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 12,
        marginBottom: 7
    },

    description: {
        fontSize: 14,
        lineHeight: 22,
        color: '#555',
        textAlign: 'justify'
    },

    location: {
        fontSize: 14,
        color: '#666',
        lineHeight: 21
    },

    button: {
        ...globalStyles.button,
        borderRadius: 0
    }
});
