import React from 'react';
import { TouchableOpacity } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

export default function CloseSubheader({ onPress }) {
	return (
		<TouchableOpacity
			onPress={onPress}
			style={{
				width: 40,
				height: 40,
				margin: 5,
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',	
			}}
		>
			<AntDesign name="close" size={26} color={'#4F5257'} />
		</TouchableOpacity>
	);
}


