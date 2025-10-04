import { all } from 'redux-saga/effects';
import { authSaga } from './auth.saga';

// Root saga объединяет все саги
export default function* rootSaga() {
  yield all([
    authSaga(),
  ]);
}
