import { all, takeEvery, takeLatest, fork, spawn } from 'redux-saga/effects';
import { Types as camaraTypes } from '../ducks/camaraDuck';
import { Types as pontosTuristicosTypes } from '../ducks/pontosTuristicosDuck';
import { Types as noticiasTypes } from '../ducks/noticiasDuck';
import { Types as vereadoresTypes } from '../ducks/vereadoresDuck';
import { Types as legislaturasTypes } from '../ducks/legislaturasDuck';
import { Types as diarioOficialTypes } from '../ducks/diarioOficialDuck';
import { Types as CNDsTypes } from '../ducks/CNDsDuck';
import { Types as municipioTypes } from '../ducks/municipioDuck';
import { Types as acoesTypes } from '../ducks/acoesDuck';
import { Types as ouvidoriaTypes } from '../ducks/ouvidoriaDuck';
import { Types as podcastsTypes } from '../ducks/podcastDuck';

import { fetchCamaraSaga } from './camaraSaga';
import { fetchPontosTuristicosSaga } from '../sagas/pontosTuristicosSaga';
import { fetchNoticiasSaga } from '../sagas/noticiasSaga';
import { fetchVereadoresSaga } from '../sagas/vereadoresSaga';
import { fetchDiarioOficialSaga } from '../sagas/diarioOficialSaga';
import { fetchCNDsSaga } from '../sagas/CNDsSaga';
import { fetchMunicipioSaga } from '../sagas/municipioSaga';
import { fetchAcoesSaga, getVotosSaga } from '../sagas/acoesSaga';
import { fetchOuvidoriaSaga } from '../sagas/ouvidoriaSaga';
import { fetchPodcastsSaga } from '../sagas/podcastsSaga';
import { fetchLegislaturasSaga } from './legislaturasSaga';



export default function* root() {
    yield all([
        takeLatest(camaraTypes.FETCH_CAMARA_SAGA, fetchCamaraSaga),
        takeLatest(pontosTuristicosTypes.FETCH_PONTOS_TURISTICOS_SAGA, fetchPontosTuristicosSaga),
        takeLatest(noticiasTypes.FETCH_NOTICIAS_SAGA, fetchNoticiasSaga),
        takeLatest(vereadoresTypes.FETCH_VEREADORES_SAGA, fetchVereadoresSaga),
        takeLatest(legislaturasTypes.FETCH_LEGISLATURAS_SAGA, fetchLegislaturasSaga),
        takeLatest(diarioOficialTypes.FETCH_DIARIO_OFICIAL_SAGA, fetchDiarioOficialSaga),
        takeLatest(CNDsTypes.FETCH_CNDs_SAGA, fetchCNDsSaga),
        takeLatest(municipioTypes.FETCH_MUNICIPIO_SAGA, fetchMunicipioSaga),
        takeLatest(acoesTypes.FETCH_ACOES_SAGA, fetchAcoesSaga),
        takeLatest(acoesTypes.GET_VOTOS_SAGA, getVotosSaga),
        takeLatest(ouvidoriaTypes.FETCH_OUVIDORIA_SAGA, fetchOuvidoriaSaga),
        takeLatest(podcastsTypes.FETCH_PODCASTS_SAGA, fetchPodcastsSaga),
    ]);
}