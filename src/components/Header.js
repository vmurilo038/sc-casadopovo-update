
import React from 'react';
import { View, Text, Image } from 'react-native';
import { useSelector } from 'react-redux';

import globalStyles from '../screens/globalStyles';

export default function Header({ title, subtitle, assetName, titleColor }) {
    const camara = useSelector(state => state.camara.data) || {};

    const logoUrl = camara?.meta_box?.logo?.[0]?.url;

    const nomeCamara = camara?.title?.rendered || title || 'Câmara Municipal';

    const partesNome = nomeCamara.split('DE');

    const primeiroTitulo = partesNome.length > 1
        ? partesNome[0] + ' DE'
        : nomeCamara;

    const segundoTitulo = partesNome.length > 1
        ? partesNome.slice(1).join('DE').trim()
        : '';

    return (
        <View
            style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'white',
                borderBottomWidth: 1,
                borderColor: '#e8e8e8'
            }}
        >
            <Image
                source={
                    assetName === 'logo_ouvidoria' ?
                        require('../../assets/logo_ouvidoria.png') :
                    assetName === 'logo_e_sic' ?
                        require('../../assets/logo_e_sic.png') :
                    logoUrl ?
                        { uri: logoUrl } :
                        require('../../assets/logo_ouvidoria.png')
                }
                resizeMode={'contain'}
                style={{
                    width: 105,
                    height: 75,
                    marginVertical: 10
                }}
            />

            <View
                style={{ justifyContent: 'center', marginLeft: 10 }}
            >
                <Text
                    style={{ ...globalStyles.text, fontSize: 13, textAlign: 'left' }}
                >
                    {primeiroTitulo}
                </Text>

                <Text
                    style={{
                        ...globalStyles.title,
                        width: 170,
                        textAlign: 'left',
                        fontSize: 17,
                        color: titleColor,
                    }}
                >
                    {segundoTitulo}
                </Text>
            </View>
        </View>
    );
}
