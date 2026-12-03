
import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    ImageBackground
} from 'react-native';

import Collapsible from 'react-native-collapsible';
import { useSelector } from 'react-redux';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

export default function CouncilorsScreen({ navigation }) {
    const councilorsData = useSelector(
        state => state.vereadores.data
    );

    const [collapsed, setCollapsed] = useState({});

    const vereadores = Array.isArray(councilorsData)
        ? councilorsData
            .filter(vereador => vereador && vereador.nome)
            .sort((a, b) => (a.ordem || 999) - (b.ordem || 999))
        : [];

    const alternarDetalhes = (id) => {
        setCollapsed(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const renderInformacao = (titulo, valor) => (
        <View style={styles.infoContainer}>
            <Text
                style={[
                    globalStyles.title,
                    styles.infoTitulo
                ]}
            >
                {titulo}
            </Text>

            <Text
                style={[
                    globalStyles.text,
                    styles.infoValor,
                    { color: colors.dark || '#333' }
                ]}
            >
                {valor || 'Não informado'}
            </Text>
        </View>
    );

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
                        contentContainerStyle={globalStyles.contentContainerScrollView}
                        style={globalStyles.scrollView}
                    >
                        {vereadores.map((vereador, index) => {
                            const id = vereador.id ?? index;
                            const aberto = Boolean(collapsed[id]);

                            return (
                                <View
                                    key={id}
                                    style={globalStyles.itemContainer}
                                >
                                    <View style={styles.headerCard}>
                                        <ImageBackground
                                            source={
                                                vereador.imagem
                                                    ? { uri: vereador.imagem }
                                                    : null
                                            }
                                            resizeMode="stretch"
                                            style={styles.imagem}
                                        />

                                        <View style={styles.dados}>
                                            <Text
                                                style={[
                                                    globalStyles.title,
                                                    styles.nome
                                                ]}
                                                selectable={true}
                                            >
                                                {vereador.nome}
                                            </Text>

                                            {renderInformacao(
                                                'Partido:',
                                                vereador.partido
                                            )}

                                            {renderInformacao(
                                                'Cargo:',
                                                vereador.cargo
                                            )}

                                            {renderInformacao(
                                                'Mandato:',
                                                vereador.legislatura
                                            )}
                                        </View>
                                    </View>

                                    <TouchableOpacity
                                        onPress={() => alternarDetalhes(id)}
                                    >
                                        <View
                                            style={[
                                                globalStyles.button,
                                                { marginBottom: 10 }
                                            ]}
                                        >
                                            <Text style={globalStyles.buttonText}>
                                                {aberto
                                                    ? 'FECHAR DETALHES'
                                                    : 'ABRIR DETALHES'}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>

                                    <Collapsible collapsed={!aberto}>
                                        <View style={styles.divisor} />

                                        {renderInformacao(
                                            'E-mail:',
                                            vereador.email
                                        )}

                                        {renderInformacao(
                                            'Telefone:',
                                            vereador.telefone
                                        )}

                                        {renderInformacao(
                                            'Data de Nascimento:',
                                            vereador.dataNascimento
                                        )}

                                        {renderInformacao(
                                            'Naturalidade:',
                                            vereador.naturalidade
                                        )}

                                        {renderInformacao(
                                            'Legislatura:',
                                            vereador.legislatura
                                        )}

                                        {renderInformacao(
                                            'Nome completo:',
                                            vereador.nomeCompleto ||
                                            vereador.apiData?.nome_completo ||
                                            vereador.nome
                                        )}

                                        {renderInformacao(
                                            'Biografia:',
                                            vereador.biografia ||
                                            vereador.apiData?.biografia
                                        )}
                                    </Collapsible>
                                </View>
                            );
                        })}

                        {vereadores.length === 0 && (
                            <View style={globalStyles.itemContainer}>
                                <Text style={globalStyles.text}>
                                    Nenhum vereador encontrado.
                                </Text>
                            </View>
                        )}
                    </ScrollView>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    headerCard: {
        flexDirection: 'row',
        marginBottom: 18
    },
    imagem: {
        height: 160,
        width: 120,
        marginRight: 15,
        backgroundColor: '#E5E5E5'
    },
    dados: {
        flex: 1
    },
    nome: {
        textAlign: 'left'
    },
    infoContainer: {
        width: '100%',
        marginBottom: 8
    },
    infoTitulo: {
        textAlign: 'left'
    },
    infoValor: {
        textAlign: 'left'
    },
    divisor: {
        width: '100%',
        height: 1,
        backgroundColor: '#F5F5F5',
        marginTop: 5,
        marginBottom: 10
    }
});
