
import React, { useEffect, useState } from 'react';
import {
    View,
    ScrollView,
    RefreshControl,
    ImageBackground,
    Alert
} from 'react-native';

import api from '../services/api';
import LRFTypeButton from '../components/LRFTypeButton';
import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CustomActivityIndicator from '../components/CustomActivityIndicator';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

function limparTexto(html = '') {
    return html
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]*>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&quot;/gi, '"')
        .replace(/&#8211;/g, '–')
        .replace(/&#8217;/g, "'")
        .replace(/&#8220;/g, '"')
        .replace(/&#8221;/g, '"')
        .replace(/\s+/g, ' ')
        .trim();
}

function extrairRelatorios(html = '') {
    const relatorios = [];

    const regex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;

    let resultado;

    while ((resultado = regex.exec(html)) !== null) {
        const link = resultado[1];
        const texto = limparTexto(resultado[2]);

        const competencia = texto.match(
            /(1º|2º|3º|1°|2°|3°)\s*quadrimestre\s*(?:de\s*)?(20\d{2})/i
        );

        if (!competencia) {
            continue;
        }

        const quadrimestre = competencia[1]
            .replace('°', 'º');

        const ano = competencia[2];

        relatorios.push({
            id: link,
            titulo: `Relatório de Gestão Fiscal`,
            ano,
            quadrimestre,
            competencia: `${quadrimestre} Quadrimestre de ${ano}`,
            url: link
        });
    }

    return relatorios.sort((a, b) => {
        if (Number(a.ano) !== Number(b.ano)) {
            return Number(b.ano) - Number(a.ano);
        }

        return Number(b.quadrimestre[0]) - Number(a.quadrimestre[0]);
    });
}

export default function LRFScreen({ navigation }) {
    const [LRFsData, setLRFsData] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLRFs = async () => {
        try {
            setLoading(true);

            const response = await api.get(
                '/wp-json/wp/v2/pages/566'
            );

            const html = response.data?.content?.rendered || '';

            const relatorios = extrairRelatorios(html);

            setLRFsData(relatorios);

            if (relatorios.length === 0) {
                Alert.alert(
                    'Aviso',
                    'Nenhum relatório de gestão fiscal foi encontrado.'
                );
            }
        } catch (error) {
            console.log('Erro ao buscar relatórios LRF:', error);

            Alert.alert(
                'Erro',
                'Não foi possível carregar os relatórios de Gestão Fiscal.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLRFs();
    }, []);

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
                        onPress={() => navigation.goBack()}
                    />

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl
                                refreshing={loading}
                                onRefresh={fetchLRFs}
                            />
                        }
                        contentContainerStyle={{ flexGrow: 1 }}
                        style={{ width: '100%' }}
                    >
                        {loading ? (
                            <CustomActivityIndicator />
                        ) : (
                            <View
                                style={{
                                    flex: 1,
                                    width: '100%',
                                    alignItems: 'center',
                                    justifyContent: 'flex-start',
                                    paddingHorizontal: 12
                                }}
                            >
                                <View style={styles.menuContainer}>
                                    <LRFTypeButton
                                        onPress={() => {
                                            navigation.navigate(
                                                'LRFDetailsScreen',
                                                {
                                                    relatorio: 'RGF',
                                                    LRFsData
                                                }
                                            );
                                        }}
                                        title="RGF"
                                        subtitle="Relatório de Gestão Fiscal"
                                    />
                                </View>
                            </View>
                        )}
                    </ScrollView>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = {
    menuContainer: {
        width: '100%'
    }
};
