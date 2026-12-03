
import React from 'react';

import {
    StyleSheet,
    Text,
    Image,
    View,
    ScrollView,
    ImageBackground,
    Linking,
    Share,
    Alert,
    useWindowDimensions
} from 'react-native';

import HTML from 'react-native-render-html';

import ButtonShare from '../components/ButtonShare';
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

export default function NoticiasDetailsScreen(props) {
    const noticia = props.route.params?.noticia;
    const windowWidth = useWindowDimensions().width;

    if (!noticia) {
        return (
            <View style={globalStyles.container}>
                <Header
                    title={strings.townHallName}
                    subtitle={strings.headerSubtitle}
                    titleColor={colors.primary}
                />

                <View style={globalStyles.itemContainer}>
                    <Text style={globalStyles.text}>
                        Não foi possível carregar esta notícia.
                    </Text>
                </View>
            </View>
        );
    }

    const titulo = noticia.title?.rendered || 'Notícia';

    const conteudo = noticia.content?.rendered || '';

    const imagem =
        noticia._embedded?.['wp:featuredmedia']?.[0]?.source_url ||
        noticia.yoast_head_json?.og_image?.[0]?.url ||
        null;

    const url =
        noticia.yoast_head_json?.canonical ||
        noticia.link ||
        '';

    const compartilhar = async () => {
        try {
            await Share.share({
                message: url || titulo
            });
        } catch (error) {
            console.log('Erro ao compartilhar:', error.message);
        }
    };

    const compartilharWhatsApp = async () => {
        try {
            const mensagem = url || titulo;
            const whatsappURL =
                `whatsapp://send?text=${encodeURIComponent(mensagem)}`;

            await Linking.openURL(whatsappURL);
        } catch (error) {
            Alert.alert(
                'WhatsApp',
                'Não foi possível abrir o WhatsApp.'
            );
        }
    };

    const compartilharFacebook = async () => {
        try {
            if (!url) {
                Alert.alert(
                    'Compartilhar',
                    'Esta notícia não possui um endereço disponível.'
                );
                return;
            }

            const facebookURL =
                `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

            await Linking.openURL(facebookURL);
        } catch (error) {
            Alert.alert(
                'Facebook',
                'Não foi possível abrir o Facebook.'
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
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}
                    >
                        <CloseSubheader
                            onPress={() => props.navigation.goBack()}
                        />

                        <View
                            style={{
                                flexDirection: 'row',
                                marginRight: 10
                            }}
                        >
                            <ButtonShare onPress={compartilharFacebook}>
                                <MaterialCommunityIcons
                                    name="facebook"
                                    size={26}
                                    color="#0866FF"
                                />
                            </ButtonShare>

                            <ButtonShare onPress={compartilharWhatsApp}>
                                <MaterialCommunityIcons
                                    name="whatsapp"
                                    size={26}
                                    color="#0DCA54"
                                />
                            </ButtonShare>

                            <ButtonShare onPress={compartilhar}>
                                <AntDesign
                                    name="sharealt"
                                    size={24}
                                    color="#4F5257"
                                />
                            </ButtonShare>
                        </View>
                    </View>

                    <ScrollView
                        style={{ width: '100%' }}
                        contentContainerStyle={{
                            justifyContent: 'flex-start',
                            alignItems: 'center',
                            flexGrow: 1,
                            paddingHorizontal: 15
                        }}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={{ width: '100%' }}>
                            {imagem && (
                                <Image
                                    source={{ uri: imagem }}
                                    resizeMode="cover"
                                    style={{
                                        width: '100%',
                                        height: 200,
                                        marginBottom: 10
                                    }}
                                />
                            )}

                            <View style={globalStyles.itemContainer}>
                                <Text
                                    style={{
                                        ...globalStyles.title,
                                        textAlign: 'left',
                                        fontSize: 20,
                                        color: colors.primary
                                    }}
                                >
                                    {titulo}
                                </Text>
                            </View>

                            <View style={globalStyles.itemContainer}>
                                {conteudo ? (
                                    <HTML
                                        tagsStyles={{
                                            p: {
                                                fontFamily: 'Montserrat_400Regular',
                                                textAlign: 'justify'
                                            }
                                        }}
                                        source={{ html: conteudo }}
                                        contentWidth={windowWidth - 50}
                                    />
                                ) : (
                                    <Text style={globalStyles.text}>
                                        O conteúdo desta notícia não está disponível.
                                    </Text>
                                )}
                            </View>
                        </View>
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
        alignItems: 'center',
        justifyContent: 'flex-start'
    }
});
