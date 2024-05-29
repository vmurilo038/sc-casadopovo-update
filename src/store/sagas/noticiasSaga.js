import { call, put } from 'redux-saga/effects';

import api from '../../services/api';
import { Types } from '../ducks/noticiasDuck';
import { tokenPref } from '../../config/Constants';

export function* fetchNoticiasSaga(action) {
    try {
        const config = {
            headers: {
                'Authorization': `Basic ${tokenPref}`
            }
        }

        let response = yield call(api.get, `/wp-json/wp/v2/posts?per_page=25&page=${action.payload.page}`, config);     
        
        yield put({
            type: Types.FETCH_NOTICIAS_SUCCEEDED, 
            payload: {
                noticias: response.data,
                currentPage: action.payload.page,
                total: response.headers["x-wp-total"],
                totalPages: response.headers["x-wp-totalpages"]
            }
        });


    } catch (e) {
        yield put({ type: Types.FETCH_NOTICIAS_FAILED, message: e.message });
    }
}