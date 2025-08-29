import { call, put } from 'redux-saga/effects';

import api from '../../services/api';
import { Types } from '../ducks/legislaturasDuck';
import { tokenPref } from '../../config/Constants';

export function* fetchLegislaturasSaga() {
    try {
        const config = {
            headers: {
                'Authorization': `Basic ${tokenPref}`
            }
        }

        const resp_legislatura = yield call(api.get, "/wp-json/wp/v2/app-legislatura?per_page=50", config)

        const legislaturaAtual = resp_legislatura.data && resp_legislatura.data.find((itemLegislatura) => itemLegislatura.meta_box.ano_inicio == "2025" )

        
        yield put({
            type: Types.FETCH_LEGISLATURAS_SUCCEEDED, 
            payload: {
                legislatura: legislaturaAtual.id
            }
        });


    } catch (e) {
        yield put({ type: Types.FETCH_LEGISLATURAS_FAILED, message: e.message });
    }
}