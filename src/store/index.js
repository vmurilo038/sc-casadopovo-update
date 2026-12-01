import { createStore, combineReducers, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';

import rootSaga from './sagas';
import { camaraReducer } from './ducks/camaraDuck';
import { pontosTuristicosReducer } from './ducks/pontosTuristicosDuck';
import { noticiasReducer } from './ducks/noticiasDuck';
import { vereadoresReducer } from './ducks/vereadoresDuck';
import { diarioOficialReducer } from './ducks/diarioOficialDuck';
import { CNDsReducer } from './ducks/CNDsDuck';
import { municipioReducer } from './ducks/municipioDuck';
import { acoesReducer } from './ducks/acoesDuck';
import { ouvidoriaReducer } from './ducks/ouvidoriaDuck';
import { podcastsReducer } from './ducks/podcastDuck';
import { LegislaturasReducer } from './ducks/legislaturasDuck';

const sagaMiddleware = createSagaMiddleware();

const rootReducer = combineReducers({
    camara: camaraReducer,
    pontosTuristicos: pontosTuristicosReducer,
    noticias: noticiasReducer,
    vereadores: vereadoresReducer,
    legislaturas: LegislaturasReducer,
    diarioOficial: diarioOficialReducer,
    CNDs: CNDsReducer,
    municipio: municipioReducer,
    acoes: acoesReducer,
    ouvidoria: ouvidoriaReducer,
    podcasts: podcastsReducer,
});

export default store = createStore(rootReducer,
    applyMiddleware(
        sagaMiddleware
    )
);

sagaMiddleware.run(rootSaga);
