import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, ImageBackground, TouchableOpacity, Linking,  TextInput, Alert } from 'react-native';
import { useSelector } from 'react-redux';
import { colors, strings, baseURL } from '../config/Constants';
import { FontAwesome5 } from '@expo/vector-icons';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';

export default function DiarioOficialDetailsScreen(props) {

	function pushdiarioArtigos() {
		let artigos = [];

		if(datasDiario['gr-artigos'][0]?.hasOwnProperty('artigo')){
			datasDiario['gr-artigos'].forEach((content) => {
				artigos = [...artigos, {'artigo': content.artigo.replace(/<[^>]*>|&nbsp;/g, ' ') ,'secretaria': content.secretaria ,'tipo': content.tipo ,'titulo': content.titulo  }]
			});
		}else{
			artigos = 'empty';
		}
		
		return artigos;
	}

	const datasDiario = props.route.params.diarioOficial['meta_box'];
	const [diarioArtigos, setdiarioArtigos] = useState(pushdiarioArtigos());
	const [Search, setSearch] = useState();

	function onSearch() {
		const diario = pushdiarioArtigos();
		let artigos = [];

		if(Search && diario != 'empty'){
			diario.forEach((content, i) => {
				const contentArg = content.artigo.toLowerCase();
	
				if(contentArg.includes(Search.toLowerCase())){
					const textSplit = content.artigo.split(new RegExp(`(${Search})`, "gi"));
					artigos = [...artigos, {'artigo': textSplit ,'secretaria': content.secretaria ,'tipo': content.tipo ,'titulo': content.titulo  }];
				}
			})
		}else if(diario != 'empty'){
			artigos = pushdiarioArtigos();
		}

		setdiarioArtigos(artigos);
	}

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
				<View
					style={globalStyles.backgroundImageTransparency}
				>
					<CloseSubheader 
						onPress={() => {
							props.navigation.goBack();
						}}
					/>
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
							<View
								activeOpacity={0.8}
								style={globalStyles.itemContainer}
							> 
								<Text
									style={{ ...globalStyles.title, textAlign: 'center', fontSize: 14, color: colors.primary }}
								>{props.route.params.diarioOficial['yoast_head_json'].og_title}</Text>
								{
									diarioArtigos != 'empty' &&
									<TouchableOpacity
										activeOpacity={0.85}
										style={{ ...globalStyles.button, flexDirection: 'row', marginTop: 10 }}
										onPress={() => {Linking.openURL(`${baseURL}/pdf-diario-oficial?do=`+props.route.params.diarioOficial.id)}}
									>
										<FontAwesome5 name="file-pdf" size={24} color={globalStyles.buttonText.color} />
										<Text
											style={{ ...globalStyles.buttonText, marginLeft: 10 }}
										>BAIXAR DIÁRIO</Text>
									</TouchableOpacity>
								}
							</View>
							<View
								activeOpacity={0.8}
								style={globalStyles.itemContainer}
							>
								<Text
									style={{ ...globalStyles.title, textAlign: 'center', fontSize: 17, color: colors.primary }}
								>Número: {datasDiario['gr-diario-oficial'].edicao}/{datasDiario['gr-diario-oficial'].exercicio}</Text>
								<Text
									style={{ ...globalStyles.title, textAlign: 'center', fontSize: 12, color: colors.primary, marginTop: 8 }}
								>Responsável Pela Geração Do Diário: {datasDiario['gr-diario-oficial'].responsavel}</Text>
							</View>
							<View
								activeOpacity={0.8}
								style={{
									...globalStyles.itemContainer, 
									padding: 8,
									display: 'flex',
									flexDirection: 'row',
									gap: 5
								}}
							> 
								<TextInput style={styles.inputSearch} onChangeText={(e) => {
									setSearch(e); 
								}}/>
								<TouchableOpacity
									style={styles.buttonSearch}
									onPress={() => {onSearch()}}
								>
									<FontAwesome5 name="search" size={20} color={'white'}/>
								</TouchableOpacity>
							</View>
							{
								diarioArtigos[0]
								?
									diarioArtigos != 'empty'
									?
										diarioArtigos.map((diario, index) => (
											<View
												key={index}
												activeOpacity={0.8}
												style={globalStyles.itemContainer}
											>												
												<Text style={{ ...globalStyles.title, textAlign: 'left', fontSize: 12, color: colors.primary, marginTop: 8 }}>
													{Array.isArray(diario.artigo) 
														? 
															diario.artigo.map((item, index) => (
																<Text key={index} style={{backgroundColor: index % 2 != 0 ? '#34a847' : 'transparent', color: index % 2 != 0 ? 'white' : colors.primary}} >{item}</Text>
															))
														: 
															diario.artigo
													}
												</Text>
											</View>
										))
									:
										<View
											activeOpacity={0.8}
											style={globalStyles.itemContainer}
										>
											<Text style={{ ...globalStyles.title, textAlign: 'center', fontSize: 15, color: colors.primary, marginTop: 8 }}
											>DIÁRIO SEM MOVIMENTAÇÃO</Text>
										</View>
								:
									<View
										activeOpacity={0.8}
										style={globalStyles.itemContainer}
									>
										<Text style={{ ...globalStyles.title, textAlign: 'center', fontSize: 15, color: colors.primary, marginTop: 8 }}
										>SEM RESULTADO</Text>
									</View>
							}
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
	},
	buttonSearch: {
		width: 40,
		height: 40,
		backgroundColor: colors.primary,
		borderRadius: 5,
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
	},
	inputSearch: {
		width: '87%', 
		height: 40,
		backgroundColor: '#f2f2f2',
		paddingHorizontal: 10,
		borderRadius: 5,
	}
});


