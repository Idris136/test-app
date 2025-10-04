import { call, put, takeLatest } from 'redux-saga/effects';
import { authApi } from '../../api/auth.api';
import * as actions from '../actions/auth.actions';
import * as types from '../types/auth.action.types';
import type { AuthResponse, User } from '../../types/auth.types';

interface ApiError {
  response?: {
    data?: {
      error?: string;
    };
  };
}

// Сага для логина
function* loginSaga(action: types.LoginRequestAction) {
  try {
    const response: AuthResponse = yield call(authApi.login, action.payload);

    // Сохранение токена в localStorage
    localStorage.setItem('token', response.token);

    yield put(actions.loginSuccess(response.token, response.user));
  } catch (error: unknown) {
    const apiError = error as ApiError;
    const errorMessage = apiError.response?.data?.error || 'Ошибка при входе в систему';
    yield put(actions.loginFailure(errorMessage));
  }
}

// Сага для логаута
function* logoutSaga() {
  try {
    yield call(authApi.logout);

    // Удаление токена из localStorage
    localStorage.removeItem('token');

    yield put(actions.logoutSuccess());
  } catch (error: unknown) {
    const apiError = error as ApiError;
    const errorMessage = apiError.response?.data?.error || 'Ошибка при выходе из системы';

    // Даже при ошибке удаляем токен
    localStorage.removeItem('token');

    yield put(actions.logoutFailure(errorMessage));
  }
}

// Сага для проверки токена
function* verifyTokenSaga() {
  try {
    const response: { valid: boolean; user: User } = yield call(authApi.verifyToken);

    if (response.valid) {
      yield put(actions.verifyTokenSuccess(response.user));
    } else {
      yield put(actions.verifyTokenFailure());
    }
  } catch {
    localStorage.removeItem('token');
    yield put(actions.verifyTokenFailure());
  }
}

// Сага для загрузки текущего пользователя
function* loadUserSaga() {
  try {
    const user: User = yield call(authApi.getCurrentUser);
    yield put(actions.loadUserSuccess(user));
  } catch (error: unknown) {
    const apiError = error as ApiError;
    const errorMessage = apiError.response?.data?.error || 'Ошибка при загрузке данных пользователя';
    yield put(actions.loadUserFailure(errorMessage));
  }
}

// Root saga для auth
export function* authSaga() {
  yield takeLatest(types.LOGIN_REQUEST, loginSaga);
  yield takeLatest(types.LOGOUT_REQUEST, logoutSaga);
  yield takeLatest(types.VERIFY_TOKEN_REQUEST, verifyTokenSaga);
  yield takeLatest(types.LOAD_USER_REQUEST, loadUserSaga);
}
