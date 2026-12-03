
import React, { useEffect, useCallback } from 'react';

import {
    Text,
    View,
    FlatList,
    ImageBackground,
    TouchableOpacity
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import CustomActivityIndicator from '../components/CustomActivityIndicator';
import noticiasActions from '../store/ducks/noticiasDuck';
import globalStyles from './globalStyles';

export default function NoticiasScreen(props) {
    const dispatch = useDispatch();

    const noticias = useSelector(state =>
        Array.isArray(state.noticias?.data)
            ? state.noticias.data
            : []
    );

    const total = useSelector(state => state.noticias?.total || 0);
    const totalPages = useSelector(state => state.noticias?.totalPages || 0);
    const currentPage = useSelector(state => state.noticias?.currentPage || 1);
    const loading = useSelector(state => state.noticias?.loading);
    const error = useSelector(state => state.noticias?.error);

    useEffect(() => {
        if (noticias.length === 0 && !loading) {
            dispatch(noticiasActions.fetchNoticias(1));
        }
    }, [dispatch]);

    const obterImagem = useCallback(noticia => {
        return (
            noticia?._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
            noticia?.yoast_head_json?.og_image?.[0]?.url ||
            null
        );
    }, []);

    const abrirNoticia = noticia => {
        props.navigation.navigate('NoticiasDetailsScreen', {
            noticia
        });
    };

    const renderNoticia = ({ item }) => {
        const imagem = obterImagem(item);

        return (
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => abrirNoticia(item)}
                style={{
                    ...globalStyles.itemContainer,
                    padding: 0,
                    borderWidth: 0
                }}
            >
                <ImageBackground
                    source={
                        imagem
                            ? { uri: imagem }
                            : require('../../assets/background_image.png')
                    }
                    resizeMode="cover"
                    style={{
                        height: 200,
                        width: '100%',
                        justifyContent: 'flex-end'
                    }}
                />

                <View
                    style={{
                        width: '100%',
                        backgroundColor: colors.primary,
                        padding: 5,
                        marginTop: 3
                    }}
                >
                    <Text
                        numberOfLines={3}
                        style={{
                            ...globalStyles.title,
                            textAlign: 'left',
                            fontSize: 15,
                            color: '#FFF'
                        }}
                    >
                        {item.title?.rendered || 'Notícia sem título'}
                    </Text>
                </View>
            </TouchableOpacity>
        );
    };

    const mudarPagina = pagina => {
        if (
            loading ||
            pagina < 1 ||
            pagina > totalPages ||
            pagina === currentPage
        ) {
            return;
        }

        dispatch(noticiasActions.fetchNoticias(pagina));
    };

    const renderRodape = () => {
        if (loading && noticias.length > 0) {
            return <CustomActivityIndicator />;
        }

        if (totalPages <= 1) return null;

        return (
            <View>
                <View
                    style={{
                        width: '100%',
                        justifyContent: 'space-between',
                        flexDirection: 'row'
                    }}
                >
                    <TouchableOpacity
                        disabled={currentPage <= 1 || loading}
                        onPress={() => mudarPagina(currentPage - 1)}
                        style={{
                            ...globalStyles.button,
                            width: 120,
                            height: 40,
                            backgroundColor: 'white',
                            borderWidth: 1,
                            borderColor:
                                currentPage <= 1 ? '#c7c3c3' : colors.primary
                        }}
                    >
                        <Text
                            style={{
                                ...globalStyles.text,
                                color:
                                    currentPage <= 1 ? '#c7c3c3' : colors.primary
                            }}
                        >
                            Anterior
                        </Text>
                    </TouchableOpacity>

                    <Text style={{ ...globalStyles.text, marginTop: 9 }}>
                        {currentPage}
                    </Text>

                    <TouchableOpacity
                        disabled={currentPage >= totalPages || loading}
                        onPress={() => mudarPagina(currentPage + 1)}
                        style={{
                            ...globalStyles.button,
                            width: 120,
                            height: 40,
                            backgroundColor: 'white',
                            borderWidth: 1,
                            borderColor:
                                currentPage >= totalPages ? '#c7c3c3' : colors.primary
                        }}
                    >
                        <Text
                            style={{
                                ...globalStyles.text,
                                color:
                                    currentPage >= totalPages ? '#c7c3c3' : colors.primary
                            }}
                        >
                            Próxima
                        </Text>
                    </TouchableOpacity>
                </View>

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        paddingVertical: 10
                    }}
                >
                    <Text style={globalStyles.text}>
                        Nº de páginas: {totalPages}
                    </Text>

                    <Text style={globalStyles.text}>
                        Nº de notícias: {total}
                    </Text>
                </View>
            </View>
        );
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

                    {loading && noticias.length === 0 ? (
                        <CustomActivityIndicator />
                    ) : (
                        <FlatList
                            data={noticias}
                            keyExtractor={item => String(item.id)}
                            renderItem={renderNoticia}
                            ListFooterComponent={renderRodape}
                            ListEmptyComponent={
                                <View style={globalStyles.itemContainer}>
                                    <Text style={globalStyles.text}>
                                        {error
                                            ? 'Não foi possível carregar as notícias.'
                                            : 'Nenhuma notícia encontrada.'}
                                    </Text>
                                </View>
                            }
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{
                                paddingHorizontal: 15,
                                paddingBottom: 15,
                                flexGrow: 1
                            }}
                            initialNumToRender={4}
                            maxToRenderPerBatch={4}
                            windowSize={5}
                            removeClippedSubviews
                        />
                    )}
                </View>
            </ImageBackground>
        </View>
    );
}
