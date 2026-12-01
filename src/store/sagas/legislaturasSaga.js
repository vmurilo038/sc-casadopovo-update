import { call, put } from 'redux-saga/effects';
import api from '../../services/api';
import { Types } from '../ducks/legislaturasDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackLegislatura } from '../../config/fallbackData';

export function* fetchLegislaturasSaga() {
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, '/wp-json/wp/v2/app-legislatura?per_page=50', config);
        const legislaturas = response.data || [];
        const atual = legislaturas.find(item => item.meta_box && item.meta_box.ano_inicio == '2025');
        yield put({
            type: Types.FETCH_LEGISLATURAS_SUCCEEDED,
            payload: { legislatura: atual ? atual.id : null }
        });
    } catch (e) {
        yield put({
            type: Types.FETCH_LEGISLATURAS_SUCCEEDED,
            payload: { legislatura: fallbackLegislatura[0].id }
        });
    }
}
