
import React, { useState } from 'react';

import {
    StyleSheet,
    View,
    ScrollView,
    TouchableOpacity,
    Text,
    Linking,
    Alert,
    ImageBackground
} from 'react-native';

import Collapsible from 'react-native-collapsible';
import {
    Entypo,
    FontAwesome5
} from '@expo/vector-icons';

import { Modal, Portal } from 'react-native-paper';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';
import { getLRFInformation } from '../util/Functions';

export default function LRFDetailsScreen({ route, navigation }) {
    const LRFsData = route.params?.LRFsData || [];
    const relatorio = route.params?.relatorio || 'RGF';

    const [collapsed, setCollapsed] = useState({});
    const [visible, setVisible] = useState(false);

    const informacao = getLRFInformation(relatorio) || {
        title: 'Relatório de Gestão Fiscal',
        info: 'Documentos oficiais referentes à Gestão Fiscal da Câmara Municipal de Caucaia.'
    };

    const relatoriosPorAno = LRFsData.reduce((grupos, item) => {
        const ano = item.ano;

        if (!grupos[ano]) {
            grupos[ano] = [];
        }

        grupos[ano].push(item);

        return grupos;
    }, {});

    const anos = Object.keys(relatoriosPorAno).sort(
        (a, b) => Number(b) - Number(a)
    );

    const abrirRelatorio = async (url) => {
        try {
            const suportado = await Linking.canOpenURL(url);

            if (!suportado) {
                Alert.alert(
                    'Erro',
                    'Não foi possível abrir o endereço do relatório.'
                );
                return;
            }

            await Linking.openURL(url);
        } catch (error) {
            console.log('Erro ao abrir relatório:', error);

            Alert.alert(
                'Erro',
                'Não foi possível abrir o relatório.'
            );
        }
    };

    const alternarAno = (ano) => {
        setCollapsed((estadoAtual) => ({
            ...estadoAtual,
            [ano]: !estadoAtual[ano]
        }));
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
                    <View
                        style={{
                            width: '100%',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}
                    >
                        <CloseSubheader
                            onPress={() => navigation.goBack()}
                        />

                        <TouchableOpacity
                            onPress={() => setVisible(true)}
                        >
                            <Entypo
                                style={{ padding: 15 }}
                                name="info-with-circle"
                                size={30}
                                color={colors.primary}
                            />
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ flexGrow: 1 }}
                        style={{ width: '100%' }}
                    >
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
                                {anos.length === 0 ? (
                                    <View style={globalStyles.itemContainer}>
                                        <Text style={styles.text}>
                                            Nenhum relatório disponível.
                                        </Text>
                                    </View>
                                ) : (
                                    anos.map((ano) => (
                                        <View
                                            key={ano}
                                            style={globalStyles.itemContainer}
                                        >
                                            <TouchableOpacity
                                                activeOpacity={0.8}
                                                onPress={() => alternarAno(ano)}
                                                style={styles.yearHeader}
                                            >
                                                <Text
                                                    style={{
                                                        ...globalStyles.title,
                                                        color: colors.primary
                                                    }}
                                                >
                                                    {ano}
                                                </Text>

                                                <Entypo
                                                    name={
                                                        collapsed[ano]
                                                            ? 'chevron-small-up'
                                                            : 'chevron-small-down'
                                                    }
                                                    size={35}
                                                    color={colors.primary}
                                                />
                                            </TouchableOpacity>

                                            <Collapsible
                                                collapsed={!collapsed[ano]}
                                            >
                                                {relatoriosPorAno[ano].map(
                                                    (item) => (
                                                        <View
                                                            key={item.id}
                                                            style={styles.reportItem}
                                                        >
                                                            <Text style={styles.reportTitle}>
                                                                Relatório de Gestão Fiscal
                                                            </Text>

                                                            <Text style={styles.text}>
                                                                {item.competencia}
                                                            </Text>

                                                            <TouchableOpacity
                                                                activeOpacity={0.85}
                                                                onPress={() => abrirRelatorio(item.url)}
                                                                style={{
                                                                    ...globalStyles.button,
                                                                    flexDirection: 'row',
                                                                    marginTop: 12
                                                                }}
                                                            >
                                                                <FontAwesome5
                                                                    name="file-pdf"
                                                                    size={22}
                                                                    color={globalStyles.buttonText.color}
                                                                />

                                                                <Text
                                                                    style={{
                                                                        ...globalStyles.buttonText,
                                                                        marginLeft: 10
                                                                    }}
                                                                >
                                                                    CONSULTAR RELATÓRIO
                                                                </Text>
                                                            </TouchableOpacity>
                                                        </View>
                                                    )
                                                )}
                                            </Collapsible>
                                        </View>
                                    ))
                                )}
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </ImageBackground>

            <Portal>
                <Modal
                    visible={visible}
                    contentContainerStyle={{
                        position: 'absolute',
                        bottom: 0,
                        width: '100%'
                    }}
                    onDismiss={() => setVisible(false)}
                >
                    <View style={styles.modalContainer}>
                        <Entypo
                            style={{ padding: 10 }}
                            name="info-with-circle"
                            size={30}
                            color={colors.primary}
                        />

                        <View style={styles.divider} />

                        <Text style={styles.modalTitle}>
                            {informacao.title}
                        </Text>

                        <Text style={styles.modalText}>
                            {informacao.info}
                        </Text>

                        <View style={styles.divider} />
                    </View>
                </Modal>
            </Portal>
        </View>
    );
}

const styles = StyleSheet.create({
    menuContainer: {
        width: '100%'
    },

    yearHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },

    reportItem: {
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0'
    },

    reportTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: colors.primary
    },

    text: {
        fontSize: 15,
        textAlign: 'left',
        marginTop: 8,
        color: '#444'
    },

    modalContainer: {
        width: '100%',
        backgroundColor: '#FFF',
        marginBottom: -1,
        alignItems: 'center',
        padding: 20
    },

    modalTitle: {
        ...globalStyles.title,
        color: colors.primary,
        textAlign: 'justify',
        marginBottom: 10
    },

    modalText: {
        ...globalStyles.text,
        color: colors.primary,
        textAlign: 'justify'
    },

    divider: {
        width: '100%',
        height: 2,
        backgroundColor: '#F5F5F5',
        marginVertical: 20
    }
});
