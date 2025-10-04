import type { User, LoginCredentials } from '../../types/auth.types';
import type { Action } from 'redux';

// Action types константы
export const LOGIN_REQUEST = 'auth/LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'auth/LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'auth/LOGIN_FAILURE';

export const LOGOUT_REQUEST = 'auth/LOGOUT_REQUEST';
export const LOGOUT_SUCCESS = 'auth/LOGOUT_SUCCESS';
export const LOGOUT_FAILURE = 'auth/LOGOUT_FAILURE';

export const VERIFY_TOKEN_REQUEST = 'auth/VERIFY_TOKEN_REQUEST';
export const VERIFY_TOKEN_SUCCESS = 'auth/VERIFY_TOKEN_SUCCESS';
export const VERIFY_TOKEN_FAILURE = 'auth/VERIFY_TOKEN_FAILURE';

export const LOAD_USER_REQUEST = 'auth/LOAD_USER_REQUEST';
export const LOAD_USER_SUCCESS = 'auth/LOAD_USER_SUCCESS';
export const LOAD_USER_FAILURE = 'auth/LOAD_USER_FAILURE';

// Action interfaces
export interface LoginRequestAction extends Action<typeof LOGIN_REQUEST> {
  payload: LoginCredentials;
}

export interface LoginSuccessAction extends Action<typeof LOGIN_SUCCESS> {
  payload: {
    token: string;
    user: User;
  };
}

export interface LoginFailureAction extends Action<typeof LOGIN_FAILURE> {
  payload: string;
}

export type LogoutRequestAction = Action<typeof LOGOUT_REQUEST>;

export type LogoutSuccessAction = Action<typeof LOGOUT_SUCCESS>;

export interface LogoutFailureAction extends Action<typeof LOGOUT_FAILURE> {
  payload: string;
}

export type VerifyTokenRequestAction = Action<typeof VERIFY_TOKEN_REQUEST>;

export interface VerifyTokenSuccessAction extends Action<typeof VERIFY_TOKEN_SUCCESS> {
  payload: User;
}

export type VerifyTokenFailureAction = Action<typeof VERIFY_TOKEN_FAILURE>;

export type LoadUserRequestAction = Action<typeof LOAD_USER_REQUEST>;

export interface LoadUserSuccessAction extends Action<typeof LOAD_USER_SUCCESS> {
  payload: User;
}

export interface LoadUserFailureAction extends Action<typeof LOAD_USER_FAILURE> {
  payload: string;
}

// Union type для всех action types
export type AuthActionTypes =
  | LoginRequestAction
  | LoginSuccessAction
  | LoginFailureAction
  | LogoutRequestAction
  | LogoutSuccessAction
  | LogoutFailureAction
  | VerifyTokenRequestAction
  | VerifyTokenSuccessAction
  | VerifyTokenFailureAction
  | LoadUserRequestAction
  | LoadUserSuccessAction
  | LoadUserFailureAction;
