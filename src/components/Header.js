import React, { useEffect, useState } from 'react';
import { View, Text, Image } from 'react-native';
import { useSelector } from 'react-redux';

import globalStyles from '../screens/globalStyles';

export default function Header({ title, subtitle, assetName, titleColor }) {
	const camara = useSelector(state => state.camara.data);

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
				source={assetName === 'logo_ouvidoria' ?
					require(`../../assets/logo_ouvidoria.png`) :
					assetName === 'logo_e_sic' ?
						require(`../../assets/logo_e_sic.png`) :
						{ uri: camara.meta_box ? camara.meta_box.logo[0].url : 'fallback' }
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
				>{camara.title && camara.title.rendered.split('DE')[0]+' DE'}</Text>
				<Text
					style={{
						...globalStyles.title,
						width: 170,
						textAlign: 'left',
						fontSize: 17,
						color: titleColor,
					}}
				>{camara.title && camara.title.rendered.split('DE')[1].trim()}</Text>
			</View>
		</View>
	)
}