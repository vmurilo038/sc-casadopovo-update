import { call, put } from 'redux-saga/effects';
import api from '../../services/api';
import { Types } from '../ducks/municipioDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackMunicipio } from '../../config/fallbackData';

export function* fetchMunicipioSaga() {
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, '/wp-json/wp/v2/app-municipio?per_page=50', config);
        const municipio = Array.isArray(response.data) && response.data.length > 0 ? response.data[0] : null;
        yield put({ type: Types.FETCH_MUNICIPIO_SUCCEEDED, payload: { municipio } });
    } catch (e) {
        yield put({ type: Types.FETCH_MUNICIPIO_SUCCEEDED, payload: { municipio: fallbackMunicipio } });
    }
}
