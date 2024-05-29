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

        yield put({
            type: Types.FETCH_VEREADORES_SUCCEEDED, 
            payload: {
                vereadores: response.data
            }
        });


    } catch (e) {
        yield put({ type: Types.FETCH_VEREADORES_FAILED, message: e.message });
    }
}