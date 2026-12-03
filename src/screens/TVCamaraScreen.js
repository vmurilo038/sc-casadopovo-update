
import React, { useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Linking,
    StyleSheet
} from 'react-native';

import { colors } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

const TV_CAMARA_URL = 'https://www.youtube.com/channel/UC7T04iwMJ4TVsTchIFK15uA';

export default function TVCamaraScreen({ navigation }) {
    const abrirTV = async () => {
        try {
            await Linking.openURL(TV_CAMARA_URL);
        } catch (error) {
            console.log('Erro ao abrir TV Câmara:', error);
        }
    };

    useEffect(() => {
        abrirTV();
    }, []);

    return (
        <View style={globalStyles.container}>
            <Header
                title="TV Câmara"
                titleColor={colors.primary}
            />

            <View style={styles.content}>
                <CloseSubheader onPress={() => navigation.goBack()} />

                <Text style={styles.title}>
                    TV Câmara de Caucaia
                </Text>

                <Text style={styles.description}>
                    Acompanhe as transmissões e os vídeos oficiais da Câmara Municipal de Caucaia.
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={abrirTV}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>
                        ACESSAR TV CÂMARA
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    content: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: colors.backgroudColorContent
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.primary,
        textAlign: 'center',
        marginBottom: 12
    },
    description: {
        fontSize: 15,
        color: '#555',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 25
    },
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 15,
        paddingHorizontal: 20,
        alignItems: 'center',
        borderRadius: 0
    },
    buttonText: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: 'bold'
    }
});
