import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView, RefreshControl, ImageBackground } from 'react-native';

import api from '../services/api';
import { colors, strings, tokenPref } from '../config/Constants';
import Header from '../components/Header';
import ServiceItem from '../components/ServiceItem';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';
import { fallbackServices } from '../config/fallbackData';


export default function ServicesScreen({ navigation }) {
	const [servicesData, setServicesData] = useState([]);
	const [loadingServicesData, setLoadingServicesData] = useState(false);
	const fetchServices = async () => {
		const config = {
            headers: {
                'Authorization': `Basic ${tokenPref}`
            }
        }

		setLoadingServicesData(true);
		try {
			const resp = await api.get('/wp-json/wp/v2/app-servico?per_page=100', config);
			setServicesData(Array.isArray(resp.data) ? resp.data : []);
		} catch (error) {
			setServicesData(fallbackServices);
		} finally {
			setLoadingServicesData(false);
		}
	}
	useEffect(() => { fetchServices() }, []);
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
						refreshControl={<RefreshControl refreshing={loadingServicesData} onRefresh={fetchServices} />}
						contentContainerStyle={{ flexGrow: 1, padding: 10, paddingTop:0 }}
						style={{ width: '100%' }}
					>
						{servicesData?.map((service) => {
							return <ServiceItem
								key={service.id}
								onPress={() => {
									navigation.navigate("ServicesDetailsScreen", { service })
								}}
								iconURL={service.meta_box.icone}
								title={service.meta_box.servico_nome}
							/>
						})}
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
});
