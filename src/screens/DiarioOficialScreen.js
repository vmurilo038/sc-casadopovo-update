
import React, { useEffect, useState } from 'react';

import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    ImageBackground,
    TouchableOpacity,
    Linking,
    Alert
} from 'react-native';

import { colors, strings } from '../config/Constants';
import api from '../services/api';

import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import CustomActivityIndicator from '../components/CustomActivityIndicator';
import globalStyles from './globalStyles';

function limparHTML(valor = '') {
    return valor
        .replace(/<[^>]*>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&quot;/gi, '"')
        .replace(/&#8211;|&#8212;/gi, '-')
        .replace(/&#8217;|&rsquo;/gi, "'")
        .replace(/&#8216;|&lsquo;/gi, "'")
        .replace(/&ldquo;|&rdquo;/gi, '"')
        .replace(/&#(\d+);/g, (match, codigo) =>
            String.fromCharCode(Number(codigo))
        )
        .replace(/&#x([a-f0-9]+);/gi, (match, codigo) =>
            String.fromCharCode(parseInt(codigo, 16))
        )
        .replace(/\s+/g, ' ')
        .trim();
}

function extrairDiarios(html = '') {
    const diarios = [];
    const regex = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;

    let resultado;
    let id = 1;

    while ((resultado = regex.exec(html)) !== null) {
        const atributos = resultado[1];
        const conteudo = resultado[2];

        const hrefMatch = atributos.match(/href=["']([^"']+)["']/i);

        if (!hrefMatch) {
            continue;
        }

        const link = hrefMatch[1];

        if (!/diario|dom-/i.test(link)) {
            continue;
        }

        const titulos = [];
        const regexTitulos = /<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi;

        let tituloMatch;

        while ((tituloMatch = regexTitulos.exec(conteudo)) !== null) {
            const titulo = limparHTML(tituloMatch[1]);

            if (titulo) {
                titulos.push(titulo);
            }
        }

        const titulo = titulos.length
            ? titulos[titulos.length - 1]
            : 'Diário Oficial do Município';

        diarios.push({
            id: id++,
            title: titulo,
            descricao: titulos.length > 1 ? titulos[0] : '',
            link
        });
    }

    return diarios;
}

export default function DiarioOficialScreen(props) {
    const [diariosOficiais, setDiariosOficiais] = useState([]);
    const [loading, setLoading] = useState(true);

    async function buscarDiarios() {
        try {
            setLoading(true);

            const response = await api.get('/wp-json/wp/v2/pages/3623');

            const html = response.data?.content?.rendered || '';

            const diarios = extrairDiarios(html);

            setDiariosOficiais(diarios);
        } catch (error) {
            console.log(
                'Erro ao buscar Diário Oficial:',
                error.response?.data || error.message
            );

            Alert.alert(
                'Erro',
                'Não foi possível carregar os Diários Oficiais. Tente novamente.'
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        buscarDiarios();
    }, []);

    async function abrirDiario(link) {
        try {
            await Linking.openURL(link);
        } catch (error) {
            Alert.alert(
                'Erro',
                'Não foi possível abrir a publicação.'
            );
        }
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
                        onPress={() => {
                            props.navigation.goBack();
                        }}
                    />

                    {loading ? (
                        <CustomActivityIndicator />
                    ) : (
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            style={{ width: '100%' }}
                            contentContainerStyle={{
                                justifyContent: 'flex-start',
                                alignItems: 'center',
                                flexGrow: 1,
                                paddingHorizontal: 15
                            }}
                        >
                            <View style={{ width: '100%', paddingBottom: 5 }}>
                                {diariosOficiais.length > 0 ? (
                                    diariosOficiais.map((diario) => (
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            key={diario.id}
                                            onPress={() => abrirDiario(diario.link)}
                                            style={styles.itemContainer}
                                        >
                                            <View style={styles.itemContent}>
                                                <Text style={styles.title}>
                                                    {diario.title}
                                                </Text>

                                                {diario.descricao ? (
                                                    <Text style={styles.description}>
                                                        {diario.descricao}
                                                    </Text>
                                                ) : null}
                                            </View>
                                        </TouchableOpacity>
                                    ))
                                ) : (
                                    <View style={styles.emptyContainer}>
                                        <Text style={globalStyles.text}>
                                            Nenhum Diário Oficial encontrado.
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </ScrollView>
                    )}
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
        alignItems: 'center',
        justifyContent: 'flex-start'
    },

    itemContainer: {
    	flexDirection: 'row',
    	width: '100%',
    	alignItems: 'flex-start',
    	justifyContent: 'center',
    	borderBottomWidth: 5,
    	borderColor: '#DDD',
    	borderRadius: 0,
    	padding: 10,
    	backgroundColor: '#FFF',
    	marginBottom: 10,
    	elevation: 2
	},

    itemContent: {
        width: '100%',
        backgroundColor: 'rgba(255,255,255,0.9)',
        padding: 8
    },

    title: {
        fontWeight: 'bold',
        fontSize: 16,
        color: colors.primary,
        textAlign: 'left'
    },

    description: {
        fontSize: 13,
        color: '#666',
        marginTop: 5
    },

    emptyContainer: {
        width: '100%',
        padding: 20,
        alignItems: 'center'
    }
});
