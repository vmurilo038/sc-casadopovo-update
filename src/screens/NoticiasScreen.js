import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, ImageBackground, TouchableOpacity, Linking, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import CustomActivityIndicator from '../components/CustomActivityIndicator';
import noticiasActions from '../store/ducks/noticiasDuck';
import globalStyles from './globalStyles';


export default function NoticiasScreen(props) {
	const noticias = useSelector(state => state.noticias.data);
	const total = useSelector(state => state.noticias.total);
	const totalPages = useSelector(state => state.noticias.totalPages);
	const currentPage = useSelector(state => state.noticias.currentPage);
	const loading = useSelector(state => state.noticias.loading);

	const dispatch = useDispatch();
	useEffect(() => {dispatch(noticiasActions.fetchNoticias(1))}, []);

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
							props.navigation.goBack();
						}}
					/>
					{!loading ? <ScrollView
						showsVerticalScrollIndicator={false}
						style={{ width: '100%' }}
						contentContainerStyle={{
							justifyContent: 'flex-start', alignItems: 'center', flexGrow: 1,
							paddingHorizontal: 15
						}}
					>
						<View style={{ width: '100%', paddingBottom: 5 }}>
							{noticias.map((noticia) => <TouchableOpacity
								activeOpacity={0.8}
								key={noticia.id}
								onPress={() => {
									props.navigation.navigate('NoticiasDetailsScreen', { noticia })
								}}
								style={{ ...globalStyles.itemContainer, padding: 0, borderWidth: 0 }}
							>
								<ImageBackground
									source={
										noticia.yoast_head_json &&
										noticia.yoast_head_json.og_image[0] &&
										{ uri: noticia.yoast_head_json.og_image[0].url }
									}
									resizeMode={'cover'}
									style={{
										height: 200,
										width: '100%',
										justifyContent: 'flex-end',
									}}
									>
								</ImageBackground>
								<View
									style={{
										width: '100%',
										flexDirection: 'row',
										backgroundColor: colors.primary,
										padding: 5,
										marginTop: 3
									}}
								>
									<Text
										numberOfLines={3}
										style={{ ...globalStyles.title, textAlign: 'left', fontSize: 15, color: '#FFF' }}
									>{noticia.title.rendered}</Text>
								</View>
							</TouchableOpacity>)}
							{totalPages > 1 && <>
								<View style={{width: '100%', display: 'flex', justifyContent: 'space-between', flexDirection: 'row'}}>
									<TouchableOpacity
										activeOpacity={0.8}
										disabled={currentPage == 1}
										onPress={() => {
											dispatch(diarioOficialActions.fetchDiarioOficial(currentPage - 1))
										}}
										style={{
											...globalStyles.button,
											width: 120,
											height: 40,
											backgroundColor: 'white',
											borderWidth: 1,
											borderColor: currentPage == 1 ? '#c7c3c3' : colors.primary
										}}
									>
										<Text style={{...globalStyles.text, color: currentPage == 1 ? '#c7c3c3' : colors.primary}}>Anterior</Text>
									</TouchableOpacity>
									<Text style={{...globalStyles.text, marginTop: 9}}
									>{currentPage}</Text>
									<TouchableOpacity
										activeOpacity={0.8}
										disabled={totalPages == currentPage}
										onPress={() => {
											dispatch(dispatch(noticiasActions.fetchNoticias(currentPage + 1)))
										}}
										style={{
											...globalStyles.button,
											width: 120,
											height: 40,
											backgroundColor: 'white',
											borderWidth: 1,
											borderColor: totalPages == currentPage ? '#c7c3c3' : colors.primary
										}}
									>
										<Text style={{...globalStyles.text, color: totalPages == currentPage ? '#c7c3c3' : colors.primary}}>Próxima</Text>
									</TouchableOpacity>
								</View>
								<View
									style={{
										flex: 1,
										flexDirection: 'row',
										alignItems: 'center',
										justifyContent: 'space-between',
										paddingVertical: 10
									}}
								>
									<Text
										style={globalStyles.text}
									>Nº de páginas: {totalPages}</Text>
									<Text
										style={globalStyles.text}
									>Nº de diários: {total}</Text>
								</View>
							</>}
						</View>					
					</ScrollView> : <CustomActivityIndicator />}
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
		fontWeight: 'bold',
		fontSize: 18,
		color: colors.primary,
	},
	itemContainer: {
		flexDirection: 'row',
		width: '100%',
		alignItems: 'flex-start',
		justifyContent: 'center',
		borderBottomWidth: 5,
		borderColor: '#DDD',
		borderRadius: 8,
		padding: 10,
		backgroundColor: '#FFF',
		marginBottom: 10,
		elevation: 2
	}
});
