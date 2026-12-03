
import React, { useEffect, useState, useCallback, useMemo } from 'react';

import {
    StyleSheet,
    Text,
    View,
    FlatList,
    TouchableOpacity,
    ImageBackground,
    RefreshControl,
    Alert
} from 'react-native';

import { Entypo } from '@expo/vector-icons';

import api from '../services/api';
import { colors, strings } from '../config/Constants';
import CloseSubheader from '../components/CloseSubheader';
import Header from '../components/Header';
import CustomActivityIndicator from '../components/CustomActivityIndicator';
import globalStyles from './globalStyles';

const ITENS_POR_PAGINA = 10;

function limparHTML(html = '') {
    return html
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<\/div>/gi, '\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&quot;/gi, '"')
        .replace(/&#8217;/gi, "'")
        .replace(/&#8216;/gi, "'")
        .replace(/&#8220;/gi, '"')
        .replace(/&#8221;/gi, '"')
        .replace(/&#8211;/gi, '–')
        .replace(/&#8212;/gi, '—')
        .replace(/&#160;/gi, ' ')
        .replace(/&#(\d+);/g, (_, code) =>
            String.fromCharCode(Number(code))
        )
        .replace(/\r/g, '')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n\s*\n/g, '\n')
        .trim();
}

function identificarVereador(titulo = '') {
    const resultado = titulo.match(
        /(?:vereador(?:a)?|vereadora)\s+(.+)/i
    );

    if (resultado) {
        return resultado[1]
            .replace(/[-–|]+$/, '')
            .trim();
    }

    return 'Vereador não identificado';
}

function formatarData(data) {
    if (!data) return '';

    const partes = data.substring(0, 10).split('-');

    if (partes.length !== 3) return data;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function extrairAcoes(publicacao, categoria) {
    const titulo = limparHTML(publicacao.title?.rendered || '');
    const conteudo = limparHTML(publicacao.content?.rendered || '');

    const vereador = identificarVereador(titulo);

    const tipo = categoria === 14
        ? 'Projeto de Indicação'
        : 'Requerimento';

    const regex = /N[º°o]\s*(\d{1,4}\/\d{2,4})/gi;

    const ocorrencias = [];
    let resultado;

    while ((resultado = regex.exec(conteudo)) !== null) {
        ocorrencias.push({
            numero: resultado[1],
            inicio: resultado.index,
            fim: regex.lastIndex
        });
    }

    const acoes = [];

    if (ocorrencias.length > 0) {
        ocorrencias.forEach((ocorrencia, index) => {
            const inicio = ocorrencia.fim;
            const fim = ocorrencias[index + 1]?.inicio || conteudo.length;

            const descricao = conteudo
                .substring(inicio, fim)
                .replace(/^\s*[-–:]?\s*/, '')
                .trim();

            acoes.push({
                id: `${publicacao.id}-${index}`,
                publicacaoId: publicacao.id,
                numero: ocorrencia.numero,
                titulo: `${tipo} Nº ${ocorrencia.numero}`,
                tipo,
                vereador,
                descricao: descricao || 'Descrição não disponível.',
                data: formatarData(publicacao.date),
                link: publicacao.link
            });
        });
    } else {
        const numero = titulo.match(/\d{1,4}\/\d{2,4}/)?.[0] || '';

        acoes.push({
            id: `${publicacao.id}-0`,
            publicacaoId: publicacao.id,
            numero,
            titulo: numero
                ? `${tipo} Nº ${numero}`
                : titulo,
            tipo,
            vereador,
            descricao: conteudo || 'Descrição não disponível.',
            data: formatarData(publicacao.date),
            link: publicacao.link
        });
    }

    return acoes;
}

async function buscarPublicacoes(categoria) {
    let pagina = 1;
    let publicacoes = [];

    while (true) {
        const response = await api.get(
            `/wp-json/wp/v2/posts?categories=${categoria}&per_page=100&page=${pagina}`
        );

        const dados = response.data || [];

        publicacoes = publicacoes.concat(dados);

        if (dados.length < 100) {
            break;
        }

        pagina++;
    }

    return publicacoes;
}

const ItemAcao = React.memo(({ acao, onPress }) => (
    <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onPress(acao)}
        style={styles.card}
    >
        <View style={styles.cardHeader}>
            <View style={styles.tipoContainer}>
                <Text style={styles.tipo}>
                    {acao.tipo}
                </Text>
            </View>

            <Entypo
                name="chevron-small-right"
                size={25}
                color={colors.primary}
            />
        </View>

        <Text style={styles.titulo}>
            {acao.titulo}
        </Text>

        <Text style={styles.vereador}>
            {acao.vereador}
        </Text>

        <Text
            numberOfLines={3}
            style={styles.descricao}
        >
            {acao.descricao}
        </Text>

        <View style={styles.rodape}>
            <Text style={styles.data}>
                Publicado em {acao.data}
            </Text>
        </View>
    </TouchableOpacity>
));

export default function AcoesScreen(props) {
    const [acoes, setAcoes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [filtro, setFiltro] = useState('Todas');
    const [pagina, setPagina] = useState(1);

    const fetchAcoes = useCallback(async (atualizacao = false) => {
        try {
            if (atualizacao) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const [indicacoes, requerimentos] = await Promise.all([
                buscarPublicacoes(14),
                buscarPublicacoes(15)
            ]);

            const listaIndicacoes = indicacoes.flatMap(publicacao =>
                extrairAcoes(publicacao, 14)
            );

            const listaRequerimentos = requerimentos.flatMap(publicacao =>
                extrairAcoes(publicacao, 15)
            );

            const listaCompleta = [
                ...listaIndicacoes,
                ...listaRequerimentos
            ].sort((a, b) => {
                const dataA = a.data.split('/').reverse().join('');
                const dataB = b.data.split('/').reverse().join('');

                return dataB.localeCompare(dataA);
            });

            setAcoes(listaCompleta);
            setPagina(1);

        } catch (error) {
            console.log(
                'Erro ao buscar ações:',
                error.response?.data || error.message
            );

            Alert.alert(
                'Erro',
                'Não foi possível carregar as ações dos vereadores. Tente novamente.'
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchAcoes();
    }, [fetchAcoes]);

    const acoesFiltradas = useMemo(() => {
        if (filtro === 'Todas') {
            return acoes;
        }

        return acoes.filter(acao => acao.tipo === filtro);
    }, [acoes, filtro]);

    const totalPaginas = Math.max(
        1,
        Math.ceil(acoesFiltradas.length / ITENS_POR_PAGINA)
    );

    const acoesPaginadas = useMemo(() => {
        const inicio = (pagina - 1) * ITENS_POR_PAGINA;

        return acoesFiltradas.slice(
            inicio,
            inicio + ITENS_POR_PAGINA
        );
    }, [acoesFiltradas, pagina]);

    const mudarFiltro = useCallback((novoFiltro) => {
        setFiltro(novoFiltro);
        setPagina(1);
    }, []);

    const selecionarAcao = useCallback((acao) => {
        props.navigation.navigate(
            'AcoesDetailsScreen',
            { acao }
        );
    }, [props.navigation]);

    const renderItem = useCallback(({ item }) => (
        <ItemAcao
            acao={item}
            onPress={selecionarAcao}
        />
    ), [selecionarAcao]);

    const keyExtractor = useCallback(
        item => item.id.toString(),
        []
    );

    const ListHeader = useMemo(() => (
        <View>
            <View style={styles.filtros}>
                {[
                    { label: 'Todas', value: 'Todas' },
                    { label: 'Requerimentos', value: 'Requerimento' },
                    { label: 'Indicações', value: 'Projeto de Indicação' }
                ].map(item => (
                    <TouchableOpacity
                        key={item.value}
                        onPress={() => mudarFiltro(item.value)}
                        style={[
                            styles.filtro,
                            filtro === item.value && styles.filtroSelecionado
                        ]}
                    >
                        <Text
                            style={[
                                styles.filtroTexto,
                                filtro === item.value && styles.filtroTextoSelecionado
                            ]}
                        >
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.total}>
                {acoesFiltradas.length} ações encontradas
            </Text>
        </View>
    ), [filtro, acoesFiltradas.length, mudarFiltro]);

    const ListFooter = useMemo(() => {
        if (acoesFiltradas.length === 0) return null;

        return (
            <View style={styles.paginacao}>
                <TouchableOpacity
                    activeOpacity={0.7}
                    disabled={pagina === 1}
                    onPress={() => setPagina(pagina - 1)}
                    style={[
                        styles.botaoPagina,
                        pagina === 1 && styles.botaoDesabilitado
                    ]}
                >
                    <Entypo
                        name="chevron-left"
                        size={20}
                        color={pagina === 1 ? '#AAAAAA' : colors.primary}
                    />

                    <Text style={[
                        styles.textoBotaoPagina,
                        pagina === 1 && styles.textoDesabilitado
                    ]}>
                        Anterior
                    </Text>
                </TouchableOpacity>

                <Text style={styles.numeroPagina}>
                    {pagina} de {totalPaginas}
                </Text>

                <TouchableOpacity
                    activeOpacity={0.7}
                    disabled={pagina >= totalPaginas}
                    onPress={() => setPagina(pagina + 1)}
                    style={[
                        styles.botaoPagina,
                        pagina >= totalPaginas && styles.botaoDesabilitado
                    ]}
                >
                    <Text style={[
                        styles.textoBotaoPagina,
                        pagina >= totalPaginas && styles.textoDesabilitado
                    ]}>
                        Próxima
                    </Text>

                    <Entypo
                        name="chevron-right"
                        size={20}
                        color={pagina >= totalPaginas ? '#AAAAAA' : colors.primary}
                    />
                </TouchableOpacity>
            </View>
        );
    }, [acoesFiltradas.length, pagina, totalPaginas]);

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

                    {loading ? (
                        <CustomActivityIndicator />
                    ) : (
                        <FlatList
                            style={styles.lista}
                            contentContainerStyle={styles.content}
                            data={acoesPaginadas}
                            keyExtractor={keyExtractor}
                            renderItem={renderItem}
                            ListHeaderComponent={ListHeader}
                            ListFooterComponent={ListFooter}
                            ListEmptyComponent={
                                <View style={globalStyles.itemContainer}>
                                    <Text style={globalStyles.text}>
                                        Nenhuma ação encontrada.
                                    </Text>
                                </View>
                            }
                            showsVerticalScrollIndicator={false}
                            refreshControl={
                                <RefreshControl
                                    refreshing={refreshing}
                                    onRefresh={() => fetchAcoes(true)}
                                />
                            }
                        />
                    )}
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    lista: {
        width: '100%'
    },

    content: {
        paddingHorizontal: 15,
        paddingBottom: 20,
        flexGrow: 1
    },

    filtros: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 15
    },

    filtro: {
        paddingVertical: 9,
        paddingHorizontal: 13,
        borderRadius: 0,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DDD',
        marginRight: 8,
        marginBottom: 8
    },

    filtroSelecionado: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
        borderRadius: 0
    },

    filtroTexto: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: '600'
    },

    filtroTextoSelecionado: {
        color: '#FFFFFF'
    },

    total: {
        fontSize: 13,
        color: '#666',
        marginBottom: 12
    },

    card: {
        ...globalStyles.itemContainer,
        borderRadius: 0,
        padding: 15,
        marginBottom: 12
    },

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },

    tipoContainer: {
        backgroundColor: '#EEF2EF',
        borderRadius: 0,
        paddingVertical: 5,
        paddingHorizontal: 9
    },

    tipo: {
        fontSize: 11,
        fontWeight: 'bold',
        color: colors.primary
    },

    titulo: {
        fontSize: 17,
        fontWeight: 'bold',
        color: colors.primary,
        marginTop: 12
    },

    vereador: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
        marginTop: 7
    },

    descricao: {
        fontSize: 14,
        color: '#666',
        lineHeight: 21,
        marginTop: 10
    },

    rodape: {
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
        marginTop: 12,
        paddingTop: 9
    },

    data: {
        fontSize: 12,
        color: '#888'
    },

    paginacao: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 18,
        marginTop: 5,
        borderTopWidth: 1,
        borderTopColor: '#DDDDDD'
    },

    botaoPagina: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 9,
        paddingHorizontal: 10,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 0
    },

    botaoDesabilitado: {
        backgroundColor: '#F3F3F3',
        borderColor: '#EEEEEE',
        borderRadius: 0
    },

    textoBotaoPagina: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.primary
    },

    textoDesabilitado: {
        color: '#AAAAAA'
    },

    numeroPagina: {
        fontSize: 13,
        fontWeight: 'bold',
        color: colors.primary
    }
});
