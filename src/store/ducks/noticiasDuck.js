export const Types = {
    FETCH_NOTICIAS_SAGA: 'FETCH_NOTICIAS_SAGA',
    FETCH_NOTICIAS_SUCCEEDED: 'FETCH_NOTICIAS_SUCCEEDED',
    FETCH_NOTICIAS_FAILED: 'FETCH_NOTICIAS_FAILED',
}

const Creators = {
    fetchNoticias: (page) => {
        return {
            type: Types.FETCH_NOTICIAS_SAGA,
            payload: { page }
        }
    },

}
export default Creators;


const initalState = {
    data: [],
    total: 0,
    currentPage: 0,
    totalPages: 0,
    loading: true,
    error: false
};

export function noticiasReducer(state = initalState, action) {
    switch (action.type) {
        case Types.FETCH_NOTICIAS_SAGA:
            console.log(`${Types.FETCH_NOTICIAS_SAGA}`);
            return { ...state, loading: true };

        case Types.FETCH_NOTICIAS_SUCCEEDED:
            console.log(`${Types.FETCH_NOTICIAS_SUCCEEDED}`);
            return {
                ...state,
                data: action.payload.noticias,
                total: action.payload.total,
                totalPages: action.payload.totalPages,
                currentPage: action.payload.currentPage,
                loading: false, error: false
            };

        case Types.FETCH_NOTICIAS_FAILED:
            console.log(`${Types.FETCH_NOTICIAS_FAILED}`);
            return { ...state, loading: false, error: true };

        default:
            return state;
    }
};

