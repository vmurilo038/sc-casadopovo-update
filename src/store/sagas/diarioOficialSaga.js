import { call, put } from 'redux-saga/effects';
import api from '../../services/api';
import { Types } from '../ducks/diarioOficialDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackDiarioOficial } from '../../config/fallbackData';

export function* fetchDiarioOficialSaga(action) {
    const page = action.payload.page || 1;
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, `/wp-json/wp/v2/app-diario-oficial?per_page=25&page=${page}`, config);
        const diarios = Array.isArray(response.data) ? response.data : [];
        yield put({
            type: Types.FETCH_DIARIO_OFICIAL_SUCCEEDED,
            payload: {
                diarioOficial: diarios,
                currentPage: 1,
                total: diarios.length,
                totalPages: 1
            }
        });
    } catch (e) {
        yield put({
            type: Types.FETCH_DIARIO_OFICIAL_SUCCEEDED,
            payload: {
                diarioOficial: fallbackDiarioOficial,
                currentPage: 1,
                total: fallbackDiarioOficial.length,
                totalPages: 1
            }
        });
    }
}
