import React, { useCallback } from 'react';
import { StyleSheet, Text, Image, View, ScrollView, TouchableOpacity, Dimensions, useWindowDimensions, ImageBackground, Linking, Button, Share } from 'react-native';
import HTML from 'react-native-render-html';
import { useSelector } from 'react-redux';
import ButtonShare from '../components/ButtonShare';
import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import { Platform } from 'react-native';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

export default function NoticiasDetailsScreen(props) {
	/* const secretarias = useSelector(state => state.secretarias.data); */
	const noticia = props.route.params?.noticia;
	const windowWidth = useWindowDimensions().width;

	const onShare = async () => {
		try {
			const result = await Share.share({
				message: noticia.yoast_head_json.canonical
			});
		} catch (error) {
			console.error('Error sharing:', error.message);
		}
	};

	const onShareWhatsApp = async () => {
		try {
			if (Platform.OS === "ios") {
				const result = await Share.share({
					message: noticia.yoast_head_json.canonical
				});
			} else {
				const message = noticia.yoast_head_json.canonical;
				const whatsappURL = `whatsapp://send?text=${encodeURIComponent(message)}`;
				const supported = await Linking.canOpenURL(whatsappURL);

				if (supported) {
					await Linking.openURL(whatsappURL);
				}
			}

		} catch (error) {
			console.error('Error sharing on WhatsApp:', error.message);
		}
	};

	const onShareFacebook = async () => {
		try {
			const url = noticia.yoast_head_json.canonical;

			const facebookURL = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
			const supported = await Linking.canOpenURL(facebookURL);

			if (supported) {
				await Linking.openURL(facebookURL);
			}

		} catch (error) {
			console.error('Error sharing on Facebook:', error.message);
		}
	};

	/* const getSecretariaName = useCallback(
		(secId) =>
			secretarias.find(sec => sec.id === secId)?.title?.rendered,
		[secretarias]); */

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
					<View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
						<CloseSubheader
							onPress={() => {
								props.navigation.goBack();
							}}
						/>
						<View style={{ display: 'flex', flexDirection: 'row', marginRight: 10 }}>
							<ButtonShare onPress={onShareFacebook}>
								<MaterialCommunityIcons name="facebook" size={26} color="#0866FF" />
							</ButtonShare>
							<ButtonShare onPress={onShareWhatsApp}>
								<MaterialCommunityIcons name="whatsapp" size={26} color="#0DCA54" />
							</ButtonShare>
							<ButtonShare onPress={onShare}>
								<AntDesign name="sharealt" size={24} color="#4F5257" />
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
							<Image
								source={{ uri: noticia.yoast_head_json.og_image[0].url }}
								resizeMode={'cover'}
								style={{
									width: '100%',
									height: 200,
									marginBottom: 10,
								}}
							/>
							<View
								activeOpacity={0.8}
								style={globalStyles.itemContainer}
							>
								<Text
									style={{ ...globalStyles.title, textAlign: 'left', fontSize: 20, color: colors.primary }}
								>{noticia.title.rendered}</Text>
							</View>
							<View
								activeOpacity={0.8}
								style={globalStyles.itemContainer}
							>
								<HTML
									tagsStyles={{
										p: { fontFamily: 'Montserrat_400Regular', textAlign: 'justify' },
									}}
									source={{ html: noticia.content.rendered }}
									contentWidth={windowWidth}
								/>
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
		justifyContent: 'flex-start',
	},
	title: {
		fontFamily: 'Montserrat_400Regular',
		fontSize: 18,
		color: colors.primary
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
		marginBottom: 10,
	}
});