export const Types = {
    FETCH_LEGISLATURAS_SAGA: 'FETCH_LEGISLATURAS_SAGA',
    FETCH_LEGISLATURAS_SUCCEEDED: 'FETCH_LEGISLATURAS_SUCCEEDED',
    FETCH_LEGISLATURAS_FAILED: 'FETCH_LEGISLATURAS_FAILED',
}

const Creators = {
    fetchLegislaturas: () => {
        return {
            type: Types.FETCH_LEGISLATURAS_SAGA,
        }
    },

}
export default Creators;


const initalState = {
    data: {},
    loading: true,
    error: false
};

export function LegislaturasReducer(state = initalState, action) {
    switch (action.type) {
        case Types.FETCH_LEGISLATURAS_SAGA:
            console.log(`${Types.FETCH_LEGISLATURAS_SAGA}`);
            return { ...state, loading: true };

        case Types.FETCH_LEGISLATURAS_SUCCEEDED:
            console.log(`${Types.FETCH_LEGISLATURAS_SUCCEEDED}`);
            return {
                ...state,
                data: action.payload.legislatura,
                loading: false, error: false
            };

        case Types.FETCH_LEGISLATURAS_FAILED:
            console.log(`${Types.FETCH_LEGISLATURAS_FAILED}`);
            return { ...state, loading: false, error: true };

        default:
            return state;
    }
};

