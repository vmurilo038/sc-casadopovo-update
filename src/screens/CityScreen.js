
import React from 'react';
import {
    StyleSheet,
    View,
    Text,
    ImageBackground
} from 'react-native';

import { WebView } from 'react-native-webview';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

const mapaHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">

    <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
    />

    <style>
        * {
            margin: 0;
            padding: 0;
        }

        html, body, #map {
            width: 100%;
            height: 100%;
        }

        .leaflet-popup-content {
            font-family: Arial, sans-serif;
            font-size: 14px;
        }
    </style>
</head>

<body>
    <div id="map"></div>

    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

    <script>
        // Coordenadas aproximadas da Câmara Municipal de Caucaia
        const camara = [-3.7327, -38.6619];

        const map = L.map('map').setView(camara, 17);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap'
        }).addTo(map);

        L.marker(camara)
            .addTo(map)
            .bindPopup(
                '<strong>Câmara Municipal de Caucaia</strong><br>' +
                'Rua Joaquim Bento Cavalcante, 620 - Grilo, Caucaia - CE'
            )
            .openPopup();
    </script>
</body>
</html>
`;

export default function CityScreen({ navigation }) {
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

                    <View style={styles.container}>
                        <Text style={styles.title}>
                            Câmara Municipal de Caucaia
                        </Text>

                        <Text style={styles.address}>
                            Rua Joaquim Bento Cavalcante, 620 - Grilo,
                            Caucaia - CE
                        </Text>

                        <View style={styles.mapContainer}>
                            <WebView
                                originWhitelist={['*']}
                                source={{ html: mapaHTML }}
                                javaScriptEnabled={true}
                                domStorageEnabled={true}
                                style={styles.map}
                                mixedContentMode="always"
                            />
                        </View>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 12
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 6
    },
    address: {
        fontSize: 13,
        color: '#666',
        marginBottom: 12
    },
    mapContainer: {
        flex: 1,
        overflow: 'hidden',
        borderRadius: 10,
        backgroundColor: '#EEEEEE'
    },
    map: {
        flex: 1
    }
});
