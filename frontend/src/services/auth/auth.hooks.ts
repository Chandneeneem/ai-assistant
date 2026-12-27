import { useMutation } from '@tanstack/react-query';

import {
    signupService,
    loginService,
} from './auth.service';

import type {
    SignupPayload,
    LoginPayload,
    AuthResponse,
} from './auth.types';

export const useSignup = () => {
    return useMutation<AuthResponse, Error, SignupPayload>({
        mutationFn: signupService,
    });
};

export const useLogin = () => {
    return useMutation<AuthResponse, Error, LoginPayload>({
        mutationFn: loginService,
    });
};