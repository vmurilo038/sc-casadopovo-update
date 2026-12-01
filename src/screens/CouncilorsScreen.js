import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, RefreshControl, Linking, TouchableOpacity, ImageBackground } from 'react-native';
import Collapsible from "react-native-collapsible";
import { useSelector } from 'react-redux';
import { Entypo, FontAwesome5 } from '@expo/vector-icons';

import api from '../services/api';
import { colors, strings, tokenPref } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';
import { fallbackCargos, fallbackLegislatura, fallbackPartidos } from '../config/fallbackData';


export default function CouncilorsScreen({ navigation }) {

	const councilorsData = useSelector(state => state.vereadores.data);
	const [collapsed, setCollapsed] = useState({});
	const [legislatura, setlegislatura] = useState();
	const [cargos, setcargos] = useState();
	const [partidos, setpartidos] = useState();
	
	const fetchcouncilors = async () => {
		const config = {
            headers: {
                'Authorization': `Basic ${tokenPref}`
            }
        }

		try {
			const resp_legislatura = await api.get('/wp-json/wp/v2/app-legislatura?per_page=50', config);
			setlegislatura(Array.isArray(resp_legislatura.data) ? resp_legislatura.data : []);

			const resp_cargos = await api.get('/wp-json/wp/v2/app-cargos?per_page=50', config);
			setcargos(Array.isArray(resp_cargos.data) ? resp_cargos.data : []);

			const resp_partidos = await api.get('/wp-json/wp/v2/app-partido?per_page=50', config);
			setpartidos(Array.isArray(resp_partidos.data) ? resp_partidos.data : []);
		} catch (error) {
			setlegislatura(fallbackLegislatura);
			setcargos(fallbackCargos);
			setpartidos(fallbackPartidos);
		}
	}
	useEffect(() => { fetchcouncilors() }, []);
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
					<ScrollView
						showsVerticalScrollIndicator={false}
						contentContainerStyle={globalStyles.contentContainerScrollView}
						style={globalStyles.scrollView}
					>
						{councilorsData && (() => {
							const elements = [];

							for (let index = 1; index < ( councilorsData.length + 1 ); index++) {
								councilorsData?.map((vereador, idx) => {
									if(vereador.meta_box.ordem == index){
										elements.push(
											<View key={idx} style={globalStyles.itemContainer} >
												<View style={{ flexDirection: 'row', marginBottom: 18 }}>
													<ImageBackground
														source={{ uri: 
															vereador.yoast_head_json.og_image && vereador.yoast_head_json.og_image[0].url
														}}
														resizeMode={'stretch'}
														style={{
															height: 160,
															width: 120,
															marginRight: 15,
															justifyContent: 'flex-end'
														}}
													>
													</ImageBackground>
													<View style={{width: '100%'}} >
														<Text
															style={{ ...globalStyles.text, textAlign: 'left' }}
															selectable={true}
														>
															{
																cargos && cargos.find((item) => item.id == vereador.meta_box.cargo).title.rendered
															}
														</Text>
														<Text
															style={{ ...globalStyles.title, color: colors.dark, textAlign: 'left' }}
															selectable={true}
														>{vereador.title.rendered}</Text>
																							
														<View style={{ width: '60%', height: 1, backgroundColor: '#F5F5F5', marginTop: 8, marginBottom: 8 }} />

														<Text
															style={{ ...globalStyles.text, textAlign: 'left' }}
															selectable={true}
														>Partido:</Text>
														<Text
															style={{ ...globalStyles.title, color: colors.dark, textAlign: 'left' }}
															selectable={true}
														>
															{
																partidos && partidos.find((item) => item.id == vereador.meta_box.partido)?.meta_box.sigla
															}
														</Text>
														<Text
															style={{ ...globalStyles.text, textAlign: 'left', marginTop: 6 }}
															selectable={true}
														>Mandato:</Text>
														<Text
															style={{ ...globalStyles.title, color: colors.dark, textAlign: 'left' }}
															selectable={true}
														>
															{
																legislatura && legislatura.find((item) => item.id == vereador.meta_box.legislatura).meta_box.ano_inicio
																+ " - " + 
																legislatura.find((item) => item.id == vereador.meta_box.legislatura).meta_box.ano_fim
															}
														</Text>
													</View>
												</View>

												<TouchableOpacity onPress={() => {
													if (collapsed[idx]) {
														setCollapsed({...collapsed, [idx]: !collapsed[idx]});
													} else {
														setCollapsed({...collapsed, [idx]: true});
													}
												}}>
													{!collapsed[idx] ? <View
														style={{...globalStyles.button, marginBottom: 10 }}
													>
														<Text
															style={globalStyles.buttonText}
														>ABRIR DETALHES</Text>
													</View> : <View
														style={{...globalStyles.button, marginBottom: 10 }}
													>
														<Text
															style={globalStyles.buttonText}
														>FECHAR DETALHES</Text>
													</View>}
												</TouchableOpacity>
												
												<Collapsible  collapsed={!collapsed[idx]}>
													<View style={{ width: '100%', height: 1, backgroundColor: '#F5F5F5', marginTop: 5, marginBottom: 10 }} />
													<View style={{width: '100%', display: 'flex', flexDirection: 'column'}} >
														<Text
															style={{ ...globalStyles.title, textAlign: 'left' }}
															selectable={true}
														>E-mail:</Text>
														<Text
															style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
															selectable={true}
														>{
															vereador.meta_box.email
															?
																<Text
																	style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																	selectable={true}
																>{vereador.meta_box.email}</Text>
															:

																<Text
																	style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																	selectable={true}
																>Não informado</Text>
														}</Text>
														<Text
															style={{ ...globalStyles.title, textAlign: 'left' }}
															selectable={true}
														>Telefone:</Text>
														{
															vereador.meta_box.telefones 
															? 
																<Text
																	style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																	selectable={true}
																>{vereador.meta_box.telefones}</Text>
															:
																<Text
																	style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																	selectable={true}
																>Não informado</Text>
														}
														<Text
															style={{ ...globalStyles.title, textAlign: 'left' }}
															selectable={true}
														>Data de Nascimento:</Text>	
														{
															vereador.meta_box.data_nasc 
															? 
																<Text
																	style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																	selectable={true}
																>{vereador.meta_box.data_nasc}</Text>
															:
																<Text
																	style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																	selectable={true}
																>Não informado</Text>
														}
														<Text
															style={{ ...globalStyles.title, textAlign: 'left' }}
															selectable={true}
														>Naturalidade:</Text>	
														{
															vereador.meta_box.naturalidade 
															? 
																<Text
																	style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																	selectable={true}
																>{vereador.meta_box.naturalidade}</Text>
															:
																<Text
																	style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																	selectable={true}
																>Não informado</Text>
														}										
													</View>	
												</Collapsible>																		
											</View>
										);
									}
								});					
							}

							councilorsData?.map((vereador, idx) => {
								if(vereador.meta_box.ordem == ''){
									elements.push(
										<View key={idx} style={globalStyles.itemContainer} >
											<View style={{ flexDirection: 'row', marginBottom: 18 }}>
												<ImageBackground
													source={{ uri: 
														vereador.yoast_head_json.og_image && vereador.yoast_head_json.og_image[0].url
													}}
													resizeMode={'stretch'}
													style={{
														height: 160,
														width: 120,
														marginRight: 15,
														justifyContent: 'flex-end'
													}}
												>
												</ImageBackground>
												<View style={{width: '100%'}} >
													<Text
														style={{ ...globalStyles.text, textAlign: 'left' }}
														selectable={true}
													>
														{
															cargos && cargos.find((item) => item.id == vereador.meta_box.cargo).title.rendered
														}
													</Text>
													<Text
														style={{ ...globalStyles.title, color: colors.dark, textAlign: 'left' }}
														selectable={true}
													>{vereador.title.rendered}</Text>
																						
													<View style={{ width: '60%', height: 1, backgroundColor: '#F5F5F5', marginTop: 8, marginBottom: 8 }} />

													<Text
														style={{ ...globalStyles.text, textAlign: 'left' }}
														selectable={true}
													>Partido:</Text>
													<Text
														style={{ ...globalStyles.title, color: colors.dark, textAlign: 'left' }}
														selectable={true}
													>
														{
															partidos && partidos.find((item) => item.id == vereador.meta_box.partido)?.meta_box.sigla
														}
													</Text>
													<Text
														style={{ ...globalStyles.text, textAlign: 'left', marginTop: 6 }}
														selectable={true}
													>Mandato:</Text>
													<Text
														style={{ ...globalStyles.title, color: colors.dark, textAlign: 'left' }}
														selectable={true}
													>
														{
															legislatura && legislatura.find((item) => item.id == vereador.meta_box.legislatura).meta_box.ano_inicio
															+ " - " + 
															legislatura.find((item) => item.id == vereador.meta_box.legislatura).meta_box.ano_fim
														}
													</Text>
												</View>
											</View>

											<TouchableOpacity onPress={() => {
												if (collapsed[idx]) {
													setCollapsed({...collapsed, [idx]: !collapsed[idx]});
												} else {
													setCollapsed({...collapsed, [idx]: true});
												}
											}}>
												{!collapsed[idx] ? <View
													style={{...globalStyles.button, marginBottom: 10 }}
												>
													<Text
														style={globalStyles.buttonText}
													>ABRIR DETALHES</Text>
												</View> : <View
													style={{...globalStyles.button, marginBottom: 10 }}
												>
													<Text
														style={globalStyles.buttonText}
													>FECHAR DETALHES</Text>
												</View>}
											</TouchableOpacity>
											
											<Collapsible  collapsed={!collapsed[idx]}>
												<View style={{ width: '100%', height: 1, backgroundColor: '#F5F5F5', marginTop: 5, marginBottom: 10 }} />
												<View style={{width: '100%', display: 'flex', flexDirection: ''}} >
													<Text
														style={{ ...globalStyles.title, textAlign: 'left' }}
														selectable={true}
													>E-mail:</Text>
													<Text
														style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
														selectable={true}
													>{
														vereador.meta_box.email
														?
															<Text
																style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																selectable={true}
															>{vereador.meta_box.email}</Text>
														:

															<Text
																style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																selectable={true}
															>Não informado</Text>
													}</Text>
													<Text
														style={{ ...globalStyles.title, textAlign: 'left' }}
														selectable={true}
													>Telefone:</Text>
													{
														vereador.meta_box.telefones 
														? 
															<Text
																style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																selectable={true}
															>{vereador.meta_box.telefones}</Text>
														:
															<Text
																style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																selectable={true}
															>Não informado</Text>
													}	
													<Text
														style={{ ...globalStyles.title, textAlign: 'left' }}
														selectable={true}
													>Data de Nascimento:</Text>	
													{
														vereador.meta_box.data_nasc 
														? 
															<Text
																style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																selectable={true}
															>{vereador.meta_box.data_nasc}</Text>
														:
															<Text
																style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																selectable={true}
															>Não informado</Text>
													}
													<Text
														style={{ ...globalStyles.title, textAlign: 'left' }}
														selectable={true}
													>Naturalidade:</Text>	
													{
														vereador.meta_box.naturalidade 
														? 
															<Text
																style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																selectable={true}
															>{vereador.meta_box.naturalidade}</Text>
														:
															<Text
																style={{ ...globalStyles.text, color: colors.dark, textAlign: 'left' }}
																selectable={true}
															>Não informado</Text>
													}	
												</View>	
											</Collapsible>																		
										</View>
									);
								}
							});

							return elements;
						})()}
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
		fontSize: 16,
		textAlign: 'center',
		marginTop: 10,
		fontWeight: 'bold',
		color: colors.primary
	},
	text: {
		fontSize: 16,
		textAlign: 'left',
		marginTop: 10,
	},
	itemContainer: {
		justifyContent: 'center',
		borderWidth: 1,
		borderColor: colors.secondary,
		padding: 30,
		marginBottom: 10
	}
});
