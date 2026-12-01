import { call, put } from 'redux-saga/effects';
import api from '../../services/api';
import { Types } from '../ducks/pontosTuristicosDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackPontosTuristicos } from '../../config/fallbackData';

export function* fetchPontosTuristicosSaga() {
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, '/wp-json/wp/v2/app-ponto-turistico?per_page=100&_embed', config);
        const pontosTuristicos = Array.isArray(response.data) ? response.data : [];
        yield put({
            type: Types.FETCH_PONTOS_TURISTICOS_SUCCEEDED,
            payload: { pontosTuristicos }
        });
    } catch (e) {
        yield put({
            type: Types.FETCH_PONTOS_TURISTICOS_SUCCEEDED,
            payload: { pontosTuristicos: fallbackPontosTuristicos }
        });
    }
}
