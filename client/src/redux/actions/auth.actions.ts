import type { LoginCredentials, User } from '../../types/auth.types';
import * as types from '../types/auth.action.types';

// Login actions
export const loginRequest = (credentials: LoginCredentials): types.LoginRequestAction => ({
  type: types.LOGIN_REQUEST,
  payload: credentials,
});

export const loginSuccess = (token: string, user: User): types.LoginSuccessAction => ({
  type: types.LOGIN_SUCCESS,
  payload: { token, user },
});

export const loginFailure = (error: string): types.LoginFailureAction => ({
  type: types.LOGIN_FAILURE,
  payload: error,
});

// Logout actions
export const logoutRequest = (): types.LogoutRequestAction => ({
  type: types.LOGOUT_REQUEST,
});

export const logoutSuccess = (): types.LogoutSuccessAction => ({
  type: types.LOGOUT_SUCCESS,
});

export const logoutFailure = (error: string): types.LogoutFailureAction => ({
  type: types.LOGOUT_FAILURE,
  payload: error,
});

// Verify token actions
export const verifyTokenRequest = (): types.VerifyTokenRequestAction => ({
  type: types.VERIFY_TOKEN_REQUEST,
});

export const verifyTokenSuccess = (user: User): types.VerifyTokenSuccessAction => ({
  type: types.VERIFY_TOKEN_SUCCESS,
  payload: user,
});

export const verifyTokenFailure = (): types.VerifyTokenFailureAction => ({
  type: types.VERIFY_TOKEN_FAILURE,
});

// Load user actions
export const loadUserRequest = (): types.LoadUserRequestAction => ({
  type: types.LOAD_USER_REQUEST,
});

export const loadUserSuccess = (user: User): types.LoadUserSuccessAction => ({
  type: types.LOAD_USER_SUCCESS,
  payload: user,
});

export const loadUserFailure = (error: string): types.LoadUserFailureAction => ({
  type: types.LOAD_USER_FAILURE,
  payload: error,
});
