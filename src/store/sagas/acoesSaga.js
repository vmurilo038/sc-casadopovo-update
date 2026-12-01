import { call, put } from 'redux-saga/effects';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../../services/api';
import { Types } from '../ducks/acoesDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackAcoes } from '../../config/fallbackData';

export function* fetchAcoesSaga() {
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, '/wp-json/wp/v2/app-acoes-gov?per_page=50', config);
        const acoes = Array.isArray(response.data) ? response.data : [];
        yield put({ type: Types.FETCH_ACOES_SUCCEEDED, payload: { acoes } });
    } catch (e) {
        yield put({ type: Types.FETCH_ACOES_SUCCEEDED, payload: { acoes: fallbackAcoes } });
    }
}

export function* getVotosSaga() {
    try {
        const votos = yield call(AsyncStorage.getItem, 'votos');
        yield put({
            type: Types.GET_VOTOS_SUCCEEDED,
            payload: { votos: votos ? JSON.parse(votos) : {} }
        });
    } catch (e) {
        yield put({ type: Types.GET_VOTOS_SUCCEEDED, payload: { votos: {} } });
    }
}
