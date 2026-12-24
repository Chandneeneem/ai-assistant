import * as Yup from 'yup';

export const loginValidationSchema = Yup.object({
    email: Yup.string()
        .email('Please enter a valid email address.')
        .required('Email is required.'),

    password: Yup.string()
        .min(6, 'Password must be at least 6 characters.')
        .required('Password is required.'),
});
export const signupValidationSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(3, 'Name must be at least 3 characters.')
        .max(50, 'Name cannot exceed 50 characters.')
        .required('Full name is required.'),

    email: Yup.string()
        .email('Please enter a valid email address.')
        .required('Email is required.'),

    password: Yup.string()
        .min(6, 'Password must be at least 6 characters.')
        .required('Password is required.'),

    confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords do not match.')
        .required('Please confirm your password.'),
});