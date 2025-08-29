import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Alert, Image, ScrollView, TouchableOpacity, ImageBackground, Dimensions, Linking } from 'react-native';
import Constants from 'expo-constants';
import { useSelector, useDispatch } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import camaraActions from '../store/ducks/camaraDuck';
import vereadoresActions from '../store/ducks/vereadoresDuck';
import legislaturasActions from '../store/ducks/legislaturasDuck';
import ouvidoriaActions from '../store/ducks/ouvidoriaDuck';
import { colors, strings, esicURL } from '../config/Constants';
import MenuItem from '../components/MenuItem';
import CustomActivityIndicator from '../components/CustomActivityIndicator';
import globalStyles from './globalStyles';

export default function MainMenuScreen({ navigation }) {
	const camara = useSelector(state => state.camara.data);
	const ouvidoria = useSelector(state => state.ouvidoria.data);
	const loading = useSelector(state => state.camara.loading);

	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(camaraActions.fetchCamara())
		//dispatch(legislaturasActions.fetchLegislaturas())
		dispatch(vereadoresActions.fetchVereadores())
		dispatch(ouvidoriaActions.fetchOuvidoria())
	}, []);

	return (
		loading ? <CustomActivityIndicator /> : <ImageBackground
			source={require('../../assets/background_image.png')}
			style={{ flex: 1 }}
		>
			<LinearGradient
				style={{ flex: 1 }}
				colors={[colors.primary + 'EE', colors.darkPrimary + 'EE']}
				start={{ x: 0, y: 1 }}
				end={{ x: 1, y: 1 }}
			>
				<View
					style={{
						flexDirection: 'row',
						width: '100%',
						height: 60,
						backgroundColor: colors.primary,
						alignItems: 'center',
						justifyContent: 'space-between',
						paddingHorizontal: 15,
						elevation: 4

					}}
				>
					<TouchableOpacity
						onPress={() => {
							Linking.openURL(esicURL);
						}}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center'
						}}
					>
						<Ionicons name="md-information-circle" size={30} color="#FFF" />
						<Text
							style={{ ...globalStyles.text, textAlign: 'left', marginLeft: 10, color: '#FFF' }}
						>e-SIC</Text>
					</TouchableOpacity>

					{/* <TouchableOpacity
						onPress={() => {
							Linking.openURL("https://esic.cmsga.ce.gov.br/ouvidoria");
						}}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center'
						}}
					>
						<Ionicons name="ios-chatbubbles" size={30} color="#FFF" />
						<Text
							style={{ ...globalStyles.text, textAlign: 'left', marginLeft: 10, color: '#FFF' }}
						>Ouvidoria</Text>
					</TouchableOpacity> */}

					{/* <TouchableOpacity
						onPress={() => { navigation.navigate('EsicScreen') }}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center'
						}}
					>
						<Ionicons name="md-information-circle" size={30} color="#FFF" />
						<Text
							style={{ ...globalStyles.text, textAlign: 'left', marginLeft: 10, color: '#FFF' }}
						>e-SIC</Text>
					</TouchableOpacity>
					<TouchableOpacity
						onPress={() => { navigation.navigate('OuvidoriaScreen', { title: ouvidoria.title?.rendered }) }}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center'
						}}
					>
						<Ionicons name="ios-chatbubbles" size={30} color="#FFF" />
						<Text
							style={{ ...globalStyles.text, textAlign: 'left', marginLeft: 10, color: '#FFF' }}
						>Ouvidoria</Text>
					</TouchableOpacity> */}
				</View>
				<ScrollView>
					<View style={{ display: 'flex', alignItems: 'center' }}>
						<Image
							source={require('../../assets/logo-cmsga.png')}
							resizeMode={'contain'}
							style={{
								width: 180,
								height: 100,
								marginTop: 20,
								marginBottom: 10
							}}
						/>
						<Text
							style={{
								fontFamily: 'Montserrat_400Regular',
								color: '#FFF',
								fontSize: 18,
								textAlign: 'center'
							}}
						>{camara.title && camara.title.rendered.split('DE')[0] + ' DE'}</Text>
						<Text
							style={{
								fontFamily: 'Montserrat_600SemiBold_Italic',
								color: '#FFF',
								fontSize: 21,
								marginTop: -2,
								textAlign: 'center',
							}}
						>{camara.title && camara.title.rendered.split('DE')[1]}</Text>
						<View style={{ width: '100%', height: 10, }}>
						</View>
					</View>
					<View>
						<View style={{ ...styles.container }}>
							<View style={styles.menuContainer}>
								<MenuItem
									onPress={() => { navigation.navigate('ChamberScreen') }}
									title={"Câmara"}
									iconSource={"FontAwesome5"}
									iconName={"university"}
								/>
								<MenuItem
									onPress={() => { navigation.navigate('BoardDirectorsScreen') }}
									iconName={"user-tie"}
									iconSource={"FontAwesome5"}
									title={"Diretoria"} />
								<MenuItem
									onPress={() => {
										navigation.navigate('CouncilorsScreen')
									}}
									iconName={"users"}
									iconSource={"FontAwesome"}
									title={"Vereadores"} />

								<MenuItem
									iconName={"map-marked-alt"}
									iconSource={"FontAwesome5"}
									title={"Município"}
									onPress={() => {
										navigation.navigate("CityScreen")
									}}
								/>
								{/* <MenuItem
									onPress={() => { navigation.navigate('PontosTuristicosScreen') }}
									iconName={"plus"}
									iconSource={"Foundation"}
									title={"Conecta Câmara"} /> */}
								<TouchableOpacity
									style={{
										width: 110,
										height: 85,
										justifyContent: 'center',
										alignItems: 'center',
										borderWidth: 1,
										borderColor: 'white',
										borderRadius: 5,
									}}
									onPress={() => {
										Linking.openURL("whatsapp://send?phone=+558533154482");
									}}
									activeOpacity={0.6}
								>
									<>
										<Image
											source={require("../../assets/iconConectaCamara.png")}
											resizeMode={'contain'}
											style={{
												width: 35,
												height: 35,
												marginBottom: -1
											}}
										/>
										<Text style={{
											color: '#FFF',
											textAlign: 'center',
											fontFamily: 'Montserrat_400Regular',
											fontSize: 16
										}}>Conecta Câmara</Text>
									</>
								</TouchableOpacity>
								<MenuItem
									onPress={() => { navigation.navigate('NoticiasScreen') }}
									iconName={"newspaper-o"}
									iconSource={"FontAwesome"}
									title={"Notícias"} />
								<MenuItem
									/* onPress={() => { navigation.navigate('AcoesScreen') }} */
									onPress={() => {
										Linking.openURL("https://sapl.saogoncalodoamarante.ce.leg.br/parlamentar/");
									}}
									iconName={"account-hard-hat"}
									iconSource={"MaterialCommunityIcons"}
									title={"Ações de Vereadores"} />
								<MenuItem
									onPress={() => { navigation.navigate('LRFScreen') }}
									iconName={"hammer"}
									iconSource={"FontAwesome5"}
									title={"LRF"} />
								<MenuItem
									onPress={() => { navigation.navigate('DiarioOficialScreen') }}
									iconName={"newsletter"}
									iconSource={"Entypo"}
									title={"Diário Oficial"} />

								<MenuItem
									onPress={() => { navigation.navigate('OuvidoriaScreen') }}
									/* onPress={() => {
										Linking.openURL("https://esic.cmsga.ce.gov.br/ouvidoria");
									}} */
									iconName={"ios-chatbubbles"}
									iconSource={"Ionicons"}
									title={"Participa Cidadão"} />
								<MenuItem
									onPress={() => { navigation.navigate('ServicesScreen') }}
									iconName={"email-newsletter"}
									iconSource={"MaterialCommunityIcons"}
									title={"Carta de Serviços"} />
								{/* <MenuItem
									onPress={() => { navigation.navigate('PodcastScreen') }}
									iconName={"tv-outline"}
									iconSource={"Ionicons"}
									title={`Podcast ${strings.townHallName}`} /> */}
								<TouchableOpacity
									style={{
										width: 110,
										height: 85,
										justifyContent: 'center',
										alignItems: 'center',
										borderWidth: 1,
										borderColor: 'white',
										borderRadius: 5,
									}}
									onPress={() => {
										Linking.openURL("https://tvcamara.cmsga.ce.gov.br");
									}}
									activeOpacity={0.6}
								>
									<>
										<Image
											source={require("../../assets/iconTvCamara.png")}
											resizeMode={'contain'}
											style={{
												width: 50,
												height: 50,
												marginBottom: 4
											}}
										/>
										<Text style={{
											color: '#FFF',
											textAlign: 'center',
											fontFamily: 'Montserrat_400Regular',
											fontSize: 16
										}}>TV Câmara</Text>
									</>
								</TouchableOpacity>
							</View>
						</View>
					</View>
				</ScrollView>
				<View
					style={{
						width: '100%',
						height: 80,
						padding: 10
					}}
				>
					<Text
						style={{ ...styles.footerText, fontFamily: 'Montserrat_600SemiBold_Italic', fontSize: 12 }}
					>{camara.title && camara.title.rendered}</Text>
					<Text
						style={styles.footerText}
					>{camara.meta_box && camara.meta_box.endereco}</Text>
					<Text
						style={styles.footerText}
					>{camara.meta_box && camara.meta_box.horario}</Text>
				</View>
			</LinearGradient>
		</ImageBackground>
	);
}

const styles = StyleSheet.create({
	container: {
		marginTop: 15,
		alignItems: 'center',
		gap: 10
	},
	menuContainer: {
		width: Dimensions.get('window').width > 510 ? 500 : 400,
		display: 'flex',
		justifyContent: 'center',
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 10
	},
	rowContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		gap: 10
	},
	footerText: {
		fontSize: 11,
		textAlign: 'center',
		color: '#FFF',
		fontFamily: 'Montserrat_400Regular'
	}
});
