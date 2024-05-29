import { call, put } from 'redux-saga/effects';
import axios from 'axios'; // Importe o módulo axios

import { Types } from '../ducks/ouvidoriaDuck';
import { esicURL, tokenEsic } from '../../config/Constants';

export function* fetchOuvidoriaSaga() {
    try {
        const config = {
            headers: {
                'Authorization': `Basic ${tokenEsic}`
            }
        }

        const response = yield call(axios.get, `${esicURL}/wp-json/wp/v2/app-ouvidoria`, config);    

        yield put({
            type: Types.FETCH_OUVIDORIA_SUCCEEDED, 
            payload: {
                ouvidoria: response.data[0]
            }
        });

    } catch (e) {
        yield put({ type: Types.FETCH_OUVIDORIA_FAILED, message: e.message });
    }
}
