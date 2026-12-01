import { call, put } from 'redux-saga/effects';
import axios from 'axios';
import { Types } from '../ducks/ouvidoriaDuck';
import { esicURL, tokenEsic } from '../../config/Constants';
import { fallbackOuvidoria } from '../../config/fallbackData';

export function* fetchOuvidoriaSaga() {
    try {
        const config = { headers: { Authorization: `Basic ${tokenEsic}` } };
        const response = yield call(axios.get, `${esicURL}/wp-json/wp/v2/app-ouvidoria`, config);
        const ouvidoria = Array.isArray(response.data) && response.data.length > 0 ? response.data[0] : null;
        yield put({ type: Types.FETCH_OUVIDORIA_SUCCEEDED, payload: { ouvidoria } });
    } catch (e) {
        yield put({ type: Types.FETCH_OUVIDORIA_SUCCEEDED, payload: { ouvidoria: fallbackOuvidoria } });
    }
}
