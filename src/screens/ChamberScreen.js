import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, ActivityIndicator, ImageBackground } from 'react-native';
import api from '../services/api';
import { useSelector } from 'react-redux';
import { FontAwesome5, Feather, AntDesign } from '@expo/vector-icons';
import { colors, strings, tokenPref } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';
import { fallbackCamara, fallbackCargos, fallbackLegislatura, fallbackPartidos, fallbackVereadores } from '../config/fallbackData';


export default function ChamberScreen({ navigation }) {
	const [ChamberData, setChamberData] = useState(null);
	const councilorsData = useSelector(state => state.vereadores.data);
	const loading = useSelector(state => state.vereadores.loading);

	const [Presidente, setPresidente] = useState({});
	const [legislatura, setlegislatura] = useState();
	const [partidos, setpartidos] = useState();

	const fetchcouncilors = async () => {
		const config = {
            headers: {
                'Authorization': `Basic ${tokenPref}`
            }
        }

		try {
			const resp_cargos = await api.get('/wp-json/wp/v2/app-cargos?per_page=50', config);
			const dataCargos = Array.isArray(resp_cargos.data) ? resp_cargos.data : [];
			const cargoPresidente = dataCargos.find(item => item.title && item.title.rendered === 'Presidente');
			const presidente = cargoPresidente && councilorsData && councilorsData.find(item => item.meta_box && item.meta_box.cargo == cargoPresidente.id);
			setPresidente(presidente || null);

			const resp_legislatura = await api.get('/wp-json/wp/v2/app-legislatura?per_page=50', config);
			setlegislatura(Array.isArray(resp_legislatura.data) ? resp_legislatura.data : []);

			const resp_partidos = await api.get('/wp-json/wp/v2/app-partido?per_page=50', config);
			setpartidos(Array.isArray(resp_partidos.data) ? resp_partidos.data : []);

			const resp_camara = await api.get('/wp-json/wp/v2/app-camara?per_page=50', config);
			setChamberData(Array.isArray(resp_camara.data) && resp_camara.data.length > 0 ? resp_camara.data[0] : null);
		} catch (error) {
			setPresidente(fallbackVereadores[0]);
			setlegislatura(fallbackLegislatura);
			setpartidos(fallbackPartidos);
			setChamberData(fallbackCamara);
		}
	}

	useEffect(() => { fetchcouncilors() }, []);

	return (
		<View style={globalStyles.container}>
			<Header
				title={strings.ChamberName}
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
					{loading ?
						<View
							style={{
								flex: 1,
								alignItems: 'center',
								justifyContent: 'center'
							}}
						>
							<ActivityIndicator size={40} color={colors.primary} />
						</View>
						:
						<ScrollView
							style={globalStyles.scrollView}
							contentContainerStyle={globalStyles.contentContainerScrollView}
							showsVerticalScrollIndicator={false}
						>
							{
								Presidente &&
								<View
									style={{ ...globalStyles.itemContainer }}
								>
									<View style={{ flexDirection: 'row' }}>
											<ImageBackground
												source={{ uri: 
													Presidente?.yoast_head_json?.og_image[0]?.url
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
													Presidente
												</Text>
												<Text
													style={{ ...globalStyles.title, color: colors.dark, textAlign: 'left' }}
													selectable={true}
												>{Presidente?.title?.rendered}</Text>
																					
												<View style={{ width: '55%', height: 1, backgroundColor: '#F5F5F5', marginTop: 8, marginBottom: 8 }} />

												<Text
													style={{ ...globalStyles.text, textAlign: 'left' }}
													selectable={true}
												>Partido:</Text>
												<Text
													style={{ ...globalStyles.title, color: colors.dark, textAlign: 'left' }}
													selectable={true}
												>
													{
														partidos && partidos.find((item) => item.id == Presidente?.meta_box.partido)?.meta_box.sigla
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
														legislatura && legislatura.find((item) => item.id == Presidente?.meta_box.legislatura)?.meta_box.ano_inicio
														+ " - " + 
														legislatura.find((item) => item.id == Presidente?.meta_box.legislatura)?.meta_box.ano_fim
													}
												</Text>
											</View>
									</View>	
								</View>
							}

							<View
								style={{ ...globalStyles.itemContainer, alignItems: 'center' }}
							>
								<Feather name="map-pin" size={40} color={colors.secondary} />
								<Text
									selectable={true}
									style={{ ...globalStyles.text, marginTop: 10 }}
								>{ChamberData?.meta_box.endereco}</Text>
								<Text
									selectable={true}
									style={{ ...globalStyles.text, marginTop: 10 }}
								>CNPJ: {ChamberData?.meta_box.CNPJ}</Text>
								<Text
									selectable={true}
									style={{ ...globalStyles.text, marginTop: 10 }}
								>{ChamberData?.meta_box.horario}</Text>
							</View>

							<View
								style={{ ...globalStyles.itemContainer, alignItems: 'center' }}
							>
								<AntDesign name="contacts" size={40} color={colors.secondary} />
								<Text
									selectable={true}
									style={{ ...globalStyles.text, marginTop: 10 }}
								>{ChamberData?.meta_box.email}</Text>
								<Text
									selectable={true}
									style={{ ...globalStyles.text, marginTop: 10 }}
								>{ChamberData?.meta_box.telefones}</Text>
							</View>
						</ScrollView>}
				</View>
			</ImageBackground>
		</View>
	);
}
