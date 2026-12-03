
import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    ImageBackground,
    TouchableOpacity,
    Image
} from 'react-native';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

const pontosTuristicos = [
    {
        id: 1,
        nome: 'Praia do Cumbuco',
        categoria: 'Praia',
        descricao: 'Um dos principais destinos turísticos de Caucaia, conhecido pelas dunas, coqueiros, passeios de buggy e prática de kitesurf.',
        localizacao: 'Cumbuco, Caucaia - CE',
        imagem: 'https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dcenter%2Cquality%3D60%2Cwidth%3D400%2Cheight%3D265%2Cdpr%3D2/tour_img/707f9a3bbb62d5d0.jpeg'
    },
    {
        id: 2,
        nome: 'Lagoa do Banana',
        categoria: 'Lagoa',
        descricao: 'Lagoa de água doce cercada por dunas e coqueiros. A região possui opções de lazer e atividades aquáticas.',
        localizacao: 'Região do Cumbuco, Caucaia - CE',
        imagem: 'https://s01.video.glbimg.com/x720/2402764.jpg'
    },
    {
        id: 3,
        nome: 'Lagoa do Parnamirim',
        categoria: 'Lagoa',
        descricao: 'Atrativo natural entre as dunas do Cumbuco, conhecido pelos passeios de buggy e pela prática de esquibunda.',
        localizacao: 'Região do Cumbuco, Caucaia - CE',
        imagem: 'https://media-cdn.tripadvisor.com/media/photo-s/0f/30/b1/08/20170502-095800-largejpg.jpg'
    },
    {
        id: 4,
        nome: 'Lagamar do Cauípe',
        categoria: 'Natureza',
        descricao: 'Área natural formada pelo encontro de rio, lagoa e dunas. É conhecida pela paisagem e pela prática de esportes a vela.',
        localizacao: 'Cauípe, Caucaia - CE',
        imagem: 'https://www.opovo.com.br/_midias/jpg/2022/09/06/_lagoa_do_cauipe_apos_reforma__11-19628672.jpg'
    },
    {
        id: 5,
        nome: 'Praia de Icaraí',
        categoria: 'Praia',
        descricao: 'Praia tradicional do litoral de Caucaia, conhecida pela orla e pela prática de esportes como o surf.',
        localizacao: 'Icaraí, Caucaia - CE',
        imagem: 'https://www.opovo.com.br/_midias/jpg/2022/11/15/750x500/1_praia_do_icarai_3-20241388.jpg'
    },
    {
        id: 6,
        nome: 'Praia da Tabuba',
        categoria: 'Praia',
        descricao: 'Praia do litoral de Caucaia, com paisagem de coqueiros e trechos de mar e areia.',
        localizacao: 'Tabuba, Caucaia - CE',
        imagem: 'https://i.pinimg.com/originals/3d/c4/a2/3dc4a267dad76675ec9930b7ca55a84a.jpg'
    },
    {
        id: 7,
        nome: 'Praia do Pacheco',
        categoria: 'Praia',
        descricao: 'Trecho do litoral de Caucaia com faixa de areia, formações rochosas e paisagem costeira.',
        localizacao: 'Pacheco, Caucaia - CE',
        imagem: 'https://i.pinimg.com/originals/10/a5/12/10a51247d32d46d59c1232f94150987d.png'
    },
    {
        id: 8,
        nome: 'Praia de Iparana',
        categoria: 'Praia',
        descricao: 'Praia localizada na região litorânea de Caucaia, com áreas de areia e formações rochosas.',
        localizacao: 'Iparana, Caucaia - CE',
        imagem: 'https://observatorio.sescdf.com.br/documents/20123/287712/sc_4838-sesc-iparana.jpg/c75ad927-75a9-8ddf-68c1-59af2a6d8859'
    },
    {
        id: 9,
        nome: 'Parque Estadual Botânico do Ceará',
        categoria: 'Natureza',
        descricao: 'Área de preservação ambiental com vegetação nativa, trilhas e espaços voltados à educação ambiental.',
        localizacao: 'CE-090, Caucaia - CE',
        imagem: 'https://www.opovo.com.br/_midias/jpg/2024/09/29/723x549/1_programacao_gratuita_parque_estadual_botanico_do_ceara_aniversario_daniel_freitas__3_-30541642.jpg'
    },
    {
        id: 10,
        nome: 'Igreja Matriz de Nossa Senhora dos Prazeres',
        categoria: 'Cultura e história',
        descricao: 'Importante referência histórica e religiosa de Caucaia, dedicada à padroeira do município.',
        localizacao: 'Centro, Caucaia - CE',
        imagem: 'https://patrimonioparatodos.wordpress.com/wp-content/uploads/2013/10/ppt-caucaia3_8.jpg'
    },
    {
        id: 11,
        nome: 'Centro de Produção Cultural Tapeba',
        categoria: 'Cultura e história',
        descricao: 'Espaço relacionado à história, à cultura e às tradições do povo indígena Tapeba.',
        localizacao: 'Caucaia - CE',
        imagem: 'https://caucaia.ce.gov.br/fotos/1355/Capa1355.jpg'
    }
];

export default function PontosTuristicosScreen(props) {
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
                        showsVerticalScrollIndicator={false}
                        style={{ width: '100%' }}
                        contentContainerStyle={styles.content}
                    >
                        <Text style={styles.heading}>
                            Conheça Caucaia
                        </Text>

                        <Text style={styles.description}>
                            Explore as praias, lagoas, paisagens naturais
                            e lugares históricos do município.
                        </Text>

                        {pontosTuristicos.map((ponto) => (
                            <TouchableOpacity
                                activeOpacity={0.85}
                                key={ponto.id}
                                onPress={() => {
                                    props.navigation.navigate(
                                        'PontosTuristicosDetailsScreen',
                                        { pontoTuristico: ponto }
                                    );
                                }}
                                style={styles.card}
                            >
                                {ponto.imagem ? (
                                    <Image
                                        source={{ uri: ponto.imagem }}
                                        style={styles.cardImage}
                                        resizeMode="cover"
                                    />
                                ) : null}

                                <View style={styles.cardContent}>
                                    <Text style={styles.category}>
                                        {ponto.categoria.toUpperCase()}
                                    </Text>

                                    <Text style={styles.cardTitle}>
                                        {ponto.nome}
                                    </Text>

                                    <Text
                                        style={styles.cardDescription}
                                        numberOfLines={2}
                                    >
                                        {ponto.descricao}
                                    </Text>

                                    <Text style={styles.location}>
                                        {ponto.localizacao}
                                    </Text>

                                    <Text style={styles.more}>
                                        Ver detalhes
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))}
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
    },
    content: {
        paddingHorizontal: 15,
        paddingBottom: 20
    },
    heading: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 6
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginBottom: 18
    },
    card: {
        width: '100%',
        backgroundColor: '#FFF',
        borderRadius: 0,
        marginBottom: 12,
        elevation: 3,
        overflow: 'hidden'
    },
    cardImage: {
        width: '100%',
        height: 190,
        backgroundColor: '#EEEEEE'
    },
    cardContent: {
        padding: 15
    },
    category: {
        color: colors.primary,
        fontSize: 11,
        fontWeight: 'bold',
        marginBottom: 7
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 7
    },
    cardDescription: {
        fontSize: 13,
        color: '#666',
        lineHeight: 19
    },
    location: {
        fontSize: 12,
        color: '#888',
        marginTop: 10
    },
    more: {
        color: colors.primary,
        fontWeight: 'bold',
        fontSize: 13,
        marginTop: 12
    }
});
