import { call, put } from 'redux-saga/effects';
import api from '../../services/api';
import { Types } from '../ducks/vereadoresDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackLegislatura, fallbackVereadores } from '../../config/fallbackData';

export function* fetchVereadoresSaga() {
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, '/wp-json/wp/v2/app-membro?per_page=50', config);
        const legislaturasResponse = yield call(api.get, '/wp-json/wp/v2/app-legislatura?per_page=50', config);
        const legislaturas = legislaturasResponse.data || [];
        const atual = legislaturas.find(item => item.meta_box && item.meta_box.ano_inicio == '2025');
        const vereadores = (response.data || []).filter(item =>
            atual && item.meta_box && item.meta_box.legislatura == atual.id
        );
        yield put({
            type: Types.FETCH_VEREADORES_SUCCEEDED,
            payload: {
                vereadores,
                legislatura: atual ? atual.id : null
            }
        });
    } catch (e) {
        yield put({
            type: Types.FETCH_VEREADORES_SUCCEEDED,
            payload: {
                vereadores: fallbackVereadores,
                legislatura: fallbackLegislatura[0].id
            }
        });
    }
}
