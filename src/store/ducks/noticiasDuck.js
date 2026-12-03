
export const Types = {
    FETCH_NOTICIAS_SAGA: 'FETCH_NOTICIAS_SAGA',
    FETCH_NOTICIAS_SUCCEEDED: 'FETCH_NOTICIAS_SUCCEEDED',
    FETCH_NOTICIAS_FAILED: 'FETCH_NOTICIAS_FAILED',
};

const Creators = {
    fetchNoticias: page => ({
        type: Types.FETCH_NOTICIAS_SAGA,
        payload: { page }
    })
};

export default Creators;

const initialState = {
    data: [],
    total: 0,
    currentPage: 0,
    totalPages: 0,
    loading: false,
    error: false
};

export function noticiasReducer(state = initialState, action) {
    switch (action.type) {
        case Types.FETCH_NOTICIAS_SAGA:
            return {
                ...state,
                loading: true,
                error: false
            };

        case Types.FETCH_NOTICIAS_SUCCEEDED:
            return {
                ...state,
                data: Array.isArray(action.payload?.noticias)
                    ? action.payload.noticias
                    : [],
                total: Number(action.payload?.total) || 0,
                totalPages: Number(action.payload?.totalPages) || 1,
                currentPage: Number(action.payload?.currentPage) || 1,
                loading: false,
                error: false
            };

        case Types.FETCH_NOTICIAS_FAILED:
            return {
                ...state,
                loading: false,
                error: true
            };

        default:
            return state;
    }
}
