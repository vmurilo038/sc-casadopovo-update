import { call, put } from 'redux-saga/effects';
import * as FileSystem from 'expo-file-system';
import api from '../../services/api';
import { Types } from '../ducks/podcastDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackPodcasts } from '../../config/fallbackData';

export function* fetchPodcastsSaga() {
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, '/wp-json/wp/v2/app-podcast?per_page=100', config);
        const podcasts = Array.isArray(response.data) ? response.data : [];
        const downloadedPodcasts = {};
        for (const podcast of podcasts) {
            const fileInfo = yield call(FileSystem.getInfoAsync, FileSystem.documentDirectory + `podcast-${podcast.id}.mp3`);
            if (fileInfo.exists) {
                downloadedPodcasts[podcast.id] = FileSystem.documentDirectory + `podcast-${podcast.id}.mp3`;
            }
        }
        yield put({
            type: Types.FETCH_PODCASTS_SUCCEEDED,
            payload: { podcasts, downloadedPodcasts }
        });
    } catch (e) {
        yield put({
            type: Types.FETCH_PODCASTS_SUCCEEDED,
            payload: { podcasts: fallbackPodcasts, downloadedPodcasts: {} }
        });
    }
}
