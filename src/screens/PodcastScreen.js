import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, RefreshControl, ImageBackground } from 'react-native';
//import * as FileSystem from 'expo-file-system';
//import { Audio } from 'expo-av';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import podcastsActions from '../store/ducks/podcastDuck';
import { playAudio } from '../services/audioPlayer';
import { colors, strings } from '../config/Constants';
import Header from '../components/Header';
import CloseSubheader from '../components/CloseSubheader';
import globalStyles from './globalStyles';
import PodcastCard from '../components/PodcastCard';


export default function PodcastScreen({ navigation }) {
	const dispatch = useDispatch();
	const podcasts = useSelector(state => state.podcasts.data);
	const loading = useSelector(state => state.podcasts.loading);
	const downloadedPodcasts = useSelector(state => state.podcasts.downloadedPodcasts);
	const playingPodcastStatus = useSelector(state => state.podcasts.playingPodcastStatus);
	const [statusPlayer, setStatusPlayer] = useState(false);
	const [isPlaying, setisPlaying] = useState();
	const nav = useNavigation();

	const fetchPodcasts = () => {
		dispatch(podcastsActions.fetchPodcasts());
	}

	useEffect(() => {
		const unsubscribe = nav.addListener('blur', () => {
			if(statusPlayer){
				playAudio(isPlaying);
			}
		});

		return () => {
			unsubscribe();
		};
	}, [nav, statusPlayer]);

	useEffect(() => {
		if (playingPodcastStatus) {
			setStatusPlayer(playingPodcastStatus.isPlaying);
		}
	}, [playingPodcastStatus]);

	useEffect(() => { fetchPodcasts() }, []);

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
					{podcasts.length
					? 
						<ScrollView
							showsVerticalScrollIndicator={false}
							refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchPodcasts} />}
							contentContainerStyle={{ flexGrow: 1, padding: 10 }}
						>
							{podcasts?.map((podcast) => {
								if (podcast.meta_box?.audio_podcast[0]?.url) {
									return <PodcastCard
										key={podcast.id}
										id={podcast.id}
										onPress={() => {
											playAudio(podcast.id);
											if(!playingPodcastStatus.isPlaying){
												setisPlaying(podcast.id);
											}
										}}
										date={podcast.meta_box?.data_podcast}
										navigation={navigation}
										localUri={downloadedPodcasts && downloadedPodcasts[podcast.id]}
										podcastUri={podcast.meta_box?.audio_podcast[podcast.meta_box?.audio_podcast.length - 1]?.url}
										title={podcast.meta_box.titulo_podcast}
										description={podcast.meta_box.descricao_podcast} />
								}
							})}
						</ScrollView>
					:
						<View
							activeOpacity={0.8}
							style={{
								...globalStyles.itemContainer, 
								width: '90%',
								marginHorizontal: '5%'
							}}
						> 
							<Text style={{ ...globalStyles.title, textAlign: 'center', fontSize: 15, color: colors.primary}}>
								Sem podcasts disponíveis
							</Text>
						</View>
					}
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
	},
	description: {
		textAlign: 'justify'
	},
	title: {
		fontWeight: 'bold',
		fontSize: 14,
		marginVertical: 10
	},
	podcastCardContainer: {
		width: '100%',
		backgroundColor: '#FFF',
		borderRadius: 8,
		elevation: 5,
		marginBottom: 20
	}
});
