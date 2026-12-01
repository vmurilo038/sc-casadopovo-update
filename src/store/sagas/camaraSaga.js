import { call, put } from 'redux-saga/effects';
import api from '../../services/api';
import { Types } from '../ducks/camaraDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackCamara } from '../../config/fallbackData';

export function* fetchCamaraSaga() {
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, '/wp-json/wp/v2/app-camara?per_page=50', config);
        const camara = Array.isArray(response.data) && response.data.length > 0 ? response.data[0] : null;
        yield put({ type: Types.FETCH_CAMARA_SUCCEEDED, payload: { camara } });
    } catch (e) {
        yield put({ type: Types.FETCH_CAMARA_SUCCEEDED, payload: { camara: fallbackCamara } });
    }
}
