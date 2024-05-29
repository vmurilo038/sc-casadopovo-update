import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import ImageView from 'react-native-image-view';
import Constants from 'expo-constants';
import { AntDesign } from '@expo/vector-icons';

export default function ImageGalleryScreen(props) {
    const images = props.route.params?.images;
    const initialPage = props.route.params?.initialPage;

    const imageIndex = initialPage ? initialPage : 0;

    return (
        <View style={{ flex: 1, backgroundColor: '#696969', paddingTop: Constants.statusBarHeight }}>
            <TouchableOpacity
                onPress={() => {
                    props.navigation.goBack();
                }}
                style={{
                    padding: 15,
                }}
            >
                <AntDesign name="close" size={24} color={'#FFF'} />
            </TouchableOpacity>
            <ImageView
                images={images.map(image => ({ source: { uri: image } }))}
                imageIndex={imageIndex}
                isVisible={true}
            />
        </View>
    );
}
