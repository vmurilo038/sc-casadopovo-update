export const Types = {
    FETCH_CAMARA_SAGA: 'FETCH_CAMARA_SAGA',
    FETCH_CAMARA_SUCCEEDED: 'FETCH_CAMARA_SUCCEEDED',
    FETCH_CAMARA_FAILED: 'FETCH_CAMARA_FAILED',
}

const Creators = {
    fetchCamara: () => {
        return {
            type: Types.FETCH_CAMARA_SAGA,
        }
    },

}
export default Creators;


const initalState = {
    data: {},
    prefeitoEVice: [],
    sexoPrefeito: 'Prefeito(a)',
    loading: true,
    error: false
};

export function camaraReducer(state = initalState, action) {
    switch (action.type) {
        case Types.FETCH_CAMARA_SAGA:
            console.log(`${Types.FETCH_CAMARA_SAGA}`);
            return { ...state, loading: true };

        case Types.FETCH_CAMARA_SUCCEEDED:
            console.log(`${Types.FETCH_CAMARA_SUCCEEDED}`);
            return {
                ...state,
                data: action.payload.camara,
                loading: false, error: false
            };

        case Types.FETCH_CAMARA_FAILED:
            console.log(`${Types.FETCH_CAMARA_FAILED}`);
            return { ...state, loading: false, error: true };

        default:
            return state;
    }
};

