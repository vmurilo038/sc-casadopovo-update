import { call, put } from 'redux-saga/effects';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../../services/api';
import { Types } from '../ducks/CNDsDuck';
import { tokenPref } from '../../config/Constants';
import { fallbackCNDs } from '../../config/fallbackData';

export function* fetchCNDsSaga() {
    try {
        const protocolsArray = yield call(AsyncStorage.getItem, 'CND_protocols');
        const protocols = protocolsArray ? JSON.parse(protocolsArray) : [];
        const newProtocols = [];
        const CNDsArray = [];
        const config = { headers: { Authorization: `Basic ${tokenPref}` } };

        if (protocols && protocols.length > 0) {
            for (let i = 0; i < protocols.length; i++) {
                const resp = yield call(api.get, `/wp-json/wp/v2/app-emissao-de-cnd?slug=protocolo-${protocols[i]}`, config);
                if (resp.data && resp.data[0]) {
                    CNDsArray.push(resp.data[0]);
                    newProtocols.push(protocols[i]);
                }
                if (resp.status === 200 && i === protocols.length - 1) {
                    yield call(AsyncStorage.setItem, 'CND_protocols', JSON.stringify(newProtocols));
                }
            }
        }

        yield put({
            type: Types.FETCH_CNDs_SUCCEEDED,
            payload: { CNDs: CNDsArray.reverse() }
        });
    } catch (e) {
        yield put({
            type: Types.FETCH_CNDs_SUCCEEDED,
            payload: { CNDs: fallbackCNDs }
        });
    }
}
