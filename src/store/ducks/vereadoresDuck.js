export const Types = {
    FETCH_VEREADORES_SAGA: 'FETCH_VEREADORES_SAGA',
    FETCH_VEREADORES_SUCCEEDED: 'FETCH_VEREADORES_SUCCEEDED',
    FETCH_VEREADORES_FAILED: 'FETCH_VEREADORES_FAILED',
}

const Creators = {
    fetchVereadores: () => {
        return {
            type: Types.FETCH_VEREADORES_SAGA,
        }
    },

}
export default Creators;


const initalState = {
    data: [],
    legislatura: {},
    loading: true,
    error: false
};

export function vereadoresReducer(state = initalState, action) {
    switch (action.type) {
        case Types.FETCH_VEREADORES_SAGA:
            console.log(`${Types.FETCH_VEREADORES_SAGA}`);
            return { ...state, loading: true };

        case Types.FETCH_VEREADORES_SUCCEEDED:
            console.log(`${Types.FETCH_VEREADORES_SUCCEEDED}`);
            return {
                ...state,
                data: action.payload.vereadores,
                legislatura: action.payload.legislatura,
                loading: false, error: false
            };

        case Types.FETCH_VEREADORES_FAILED:
            console.log(`${Types.FETCH_VEREADORES_FAILED}`);
            return { ...state, loading: false, error: true };

        default:
            return state;
    }
};

