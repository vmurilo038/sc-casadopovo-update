
import { call, put } from 'redux-saga/effects';

import api from '../../services/api';
import { Types } from '../ducks/noticiasDuck';

export function* fetchNoticiasSaga(action) {
    try {
        const pagina = Math.max(
            1,
            Number(action?.payload?.page) || 1
        );

        const response = yield call(
            api.get,
            '/wp-json/wp/v2/posts',
            {
                params: {
                    per_page: 10,
                    page: pagina,
                    categories: 7,
                    categories_exclude: '14,15',
                    _embed: 'wp:featuredmedia'
                },
                timeout: 20000
            }
        );

        const noticias = Array.isArray(response.data)
            ? response.data
            : [];

        yield put({
            type: Types.FETCH_NOTICIAS_SUCCEEDED,
            payload: {
                noticias,
                currentPage: pagina,
                total: Number(response.headers['x-wp-total']) || 0,
                totalPages: Number(response.headers['x-wp-totalpages']) || 1
            }
        });

        console.log('Notícias carregadas:', noticias.length);
        console.log('Página:', pagina);

    } catch (error) {
        console.log(
            'Erro ao buscar notícias:',
            error.response?.data || error.message
        );

        yield put({
            type: Types.FETCH_NOTICIAS_FAILED,
            message: error.message
        });
    }
}
