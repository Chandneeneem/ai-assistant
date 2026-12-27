
import { Link, useNavigate } from 'react-router-dom';
import { Bot, User, Mail, Lock } from 'lucide-react';
import { useFormik } from 'formik';
import { isAxiosError } from 'axios';

import { signupValidationSchema } from '@/utils/validations/auth.validation';
import { useSignup } from '@/services/auth/auth.hooks';
import { showToast } from '@/components/common/toast/toast';

interface SignupFormValues {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

function SignupPage() {
    const navigate = useNavigate();
    const signupMutation = useSignup();

    const formik = useFormik<SignupFormValues>({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: signupValidationSchema,

        onSubmit: async (values, { setSubmitting, setStatus }) => {
            try {
                const response = await signupMutation.mutateAsync({
                    name: values.name,
                    email: values.email,
                    password: values.password,
                });

                localStorage.setItem('token', response.data.token);

                showToast.success(
                    response.message || 'Signup successful!'
                );
                navigate('/dashboard');
            } catch (error) {

                if (isAxiosError(error)) {
                    showToast.error(
                        error.response?.data?.message || 'Signup failed. Please try again.'
                    );
                } else {
                    showToast.error('Something went wrong. Please try again.');
                }
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-brand">
                    <div className="auth-logo">
                        <Bot size={28} />
                    </div>
                    <h3>Knowledge AI</h3>
                    <p>Create your personal knowledge assistant</p>
                </div>

                <div className="auth-heading">
                    <h2>Create Account</h2>
                    <p>Get started with your AI knowledge assistant.</p>
                </div>

                <form onSubmit={formik.handleSubmit}>
                    <div className="auth-form-group">
                        <label htmlFor="name">Full Name</label>
                        <div className="auth-input">
                            <User size={18} />
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                        </div>
                        {formik.touched.name && formik.errors.name && (
                            <small className="text-danger">
                                {formik.errors.name}
                            </small>
                        )}
                    </div>

                    <div className="auth-form-group">
                        <label htmlFor="email">Email Address</label>
                        <div className="auth-input">
                            <Mail size={18} />
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                        </div>
                        {formik.touched.email && formik.errors.email && (
                            <small className="text-danger">
                                {formik.errors.email}
                            </small>
                        )}
                    </div>

                    <div className="auth-form-group">
                        <label htmlFor="password">Password</label>
                        <div className="auth-input">
                            <Lock size={18} />
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Create password"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                        </div>
                        {formik.touched.password && formik.errors.password && (
                            <small className="text-danger">
                                {formik.errors.password}
                            </small>
                        )}
                    </div>

                    <div className="auth-form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <div className="auth-input">
                            <Lock size={18} />
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                placeholder="Confirm password"
                                value={formik.values.confirmPassword}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                        </div>
                        {formik.touched.confirmPassword &&
                            formik.errors.confirmPassword && (
                                <small className="text-danger">
                                    {formik.errors.confirmPassword}
                                </small>
                            )}
                    </div>

                    {formik.status && (
                        <div className="alert alert-danger">
                            {formik.status}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={formik.isSubmitting || signupMutation.isPending}
                    >
                        {signupMutation.isPending
                            ? 'Creating Account...'
                            : 'Create Account'}
                    </button>
                </form>

                <div className="auth-footer">
                    Already have an account?
                    <Link to="/login"> Sign In</Link>
                </div>
            </div>
        </div>
    );
}

export default SignupPage;
