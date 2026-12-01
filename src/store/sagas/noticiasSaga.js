import { call, put } from 'redux-saga/effects';
import api from '../../services/api';
import { Types } from '../ducks/noticiasDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackNoticias } from '../../config/fallbackData';

export function* fetchNoticiasSaga(action) {
    const page = action.payload.page || 1;
    try {
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };
        const response = yield call(api.get, `/wp-json/wp/v2/posts?per_page=25&page=${page}`, config);
        const noticias = Array.isArray(response.data) ? response.data : [];
        yield put({
            type: Types.FETCH_NOTICIAS_SUCCEEDED,
            payload: {
                noticias,
                currentPage: 1,
                total: noticias.length,
                totalPages: 1
            }
        });
    } catch (e) {
        yield put({
            type: Types.FETCH_NOTICIAS_SUCCEEDED,
            payload: {
                noticias: fallbackNoticias,
                currentPage: 1,
                total: fallbackNoticias.length,
                totalPages: 1
            }
        });
    }
}
