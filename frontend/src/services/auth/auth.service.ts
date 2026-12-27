import api from '@/services/api/axios';
import AUTH_ENDPOINTS from './auth.endpoints';

import type {
    SignupPayload,
    LoginPayload,
    AuthResponse,
} from './auth.types';

export const signupService = async (
    payload: SignupPayload
): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>(
        AUTH_ENDPOINTS.SIGNUP,
        payload
    );

    return data;
};

export const loginService = async (
    payload: LoginPayload
): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>(
        AUTH_ENDPOINTS.LOGIN,
        payload
    );

    return data;
};