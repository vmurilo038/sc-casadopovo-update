import { call, put } from 'redux-saga/effects';

import api from '../../services/api';
import { Types } from '../ducks/vereadoresDuck';
import { tokenPref } from '../../config/Constants';

export function* fetchVereadoresSaga() {
    try {
        
        const config = {
            headers: {
                'Authorization': `Basic ${tokenPref}`
            }
        }

        const response = yield call(api.get, '/wp-json/wp/v2/app-membro?per_page=50', config);

         const resp_legislatura = yield call(api.get, "/wp-json/wp/v2/app-legislatura?per_page=50", config)

        const legislaturaAtual = resp_legislatura.data && resp_legislatura.data.find((itemLegislatura) => itemLegislatura.meta_box.ano_inicio == "2025" )

        const vereadoresFiltered = response?.data?.filter((itemVereador) => itemVereador?.meta_box?.legislatura == legislaturaAtual.id)

        yield put({
            type: Types.FETCH_VEREADORES_SUCCEEDED, 
            payload: {
                vereadores: vereadoresFiltered,
            }
        });


    } catch (e) {
        yield put({ type: Types.FETCH_VEREADORES_FAILED, message: e.message });
    }
}