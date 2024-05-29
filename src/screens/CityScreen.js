import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Dimensions, useWindowDimensions, ImageBackground, Linking, TouchableOpacity } from 'react-native';
import api from '../services/api';
import HTML from 'react-native-render-html';
import { Entypo } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import CustomActivityIndicator from '../components/CustomActivityIndicator';
import globalStyles from './globalStyles';
import municipioActions from '../store/ducks/municipioDuck';


export default function MainMenuScreen({ navigation }) {
	const municipio = useSelector(state => state.municipio.data);
	const loading = useSelector(state => state.municipio.loading);
	const error = useSelector(state => state.municipio.error);
	const dispatch = useDispatch();

	const windowWidth = useWindowDimensions().width;
	
	useEffect(() => { dispatch(municipioActions.fetchMunicipio()) }, []);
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
				<View
					style={globalStyles.backgroundImageTransparency}
				>
					<CloseSubheader
						onPress={() => {
							navigation.goBack();
						}}
					/>
					{!loading ? <ScrollView
						showsVerticalScrollIndicator={false}
						style={{ flex: 1, padding: 10 , paddingTop: 0}}
					>
						{!error && <View
							style={globalStyles.itemContainer}
						>
							<Text
								style={{ ...globalStyles.title, fontSize: 20, marginBottom: 10 }}
							>{municipio?.title?.rendered}</Text>

							<TouchableOpacity
								activeOpacity={0.8}
								style={{
									...globalStyles.button,
									marginBottom: 10
								}}
								onPress={async () => {
									try {
										if(municipio?.meta_box['gr-municipio'].googlemaps){
											const supported = await Linking.canOpenURL(municipio?.meta_box['gr-municipio'].googlemaps);

											if (supported) {
												await Linking.openURL(municipio?.meta_box['gr-municipio'].googlemaps);
											} else {
												Alert.alert("Erro ao abrir", "Tivemos um problema ao abrir o mapa.")
											}
										}else{
											Alert.alert("Localização indisponível")
										}
									} catch (err) {
										console.log(err.message)
									}
								}}
							>
								<Entypo name="location" size={24} color={globalStyles.buttonText.color} />
							</TouchableOpacity>

							{!!municipio?.meta_box['gr-municipio'].municipio_historia && <HTML
								tagsStyles={{
									p: { fontFamily: 'Montserrat_400Regular', marginBottom: 10 },
									b: { fontFamily: 'Montserrat_600SemiBold_Italic' },
								}}

								source={{ html: municipio?.meta_box['gr-municipio'].municipio_historia.replace(/<center>(.*?)<\/center>/g, '$1') }} 
								contentWidth={windowWidth} 
								ignoredDomTags={['center']}
							  />
							}
						</View>}
					</ScrollView> : <CustomActivityIndicator />}
				</View>
			</ImageBackground>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.backgroudColor,
		alignItems: 'center',
		justifyContent: 'flex-start',
		//padding: 10,
	},
	menuContainer: {
		flexDirection: 'row',
		width: '100%',
	},
	text: {
		textAlign: 'justify'
	},
	title: {
		fontWeight: 'bold',
		fontSize: 14,
		marginVertical: 10
	},
	cityName: {
		fontWeight: 'bold',
		fontSize: 16,
		marginVertical: 10,
		textAlign: 'center'
	},
	itemContainer: {
		width: '100%',
		alignItems: 'flex-start',
		justifyContent: 'center',
		borderBottomWidth: 5,
		borderColor: '#DDD',
		borderRadius: 8,
		padding: 10,
		backgroundColor: '#FFF',
		marginBottom: 20
	}
});
