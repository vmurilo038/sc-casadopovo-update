import { call, put } from 'redux-saga/effects';

import api from '../../services/api';
import { Types } from '../ducks/camaraDuck';
import { tokenPref } from '../../config/Constants';

export function* fetchCamaraSaga(action) {
    try {

        const config = {
            headers: {
                'Authorization': `Basic ${tokenPref}`
            }
        }

        const response = yield call(api.get, '/wp-json/wp/v2/app-camara?per_page=50', config);        

        yield put({
            type: Types.FETCH_CAMARA_SUCCEEDED, payload: {
                camara: response.data[0],
            }
        });


    } catch (e) {
        yield put({ type: Types.FETCH_CAMARA_FAILED, message: e.message });
    }
}