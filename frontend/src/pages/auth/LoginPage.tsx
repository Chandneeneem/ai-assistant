// import { Link } from 'react-router-dom';
// import { Bot, Mail, Lock } from 'lucide-react';

// function LoginPage() {
//     // const navigate = useNavigate();

//     const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();

//         // Backend login API will be integrated here.
//         console.log('Login form submitted');
//     };

//     return (
//         <div className="auth-container">
//             <div className="auth-card">
//                 <div className="auth-brand">
//                     <div className="auth-logo">
//                         <Bot size={28} />
//                     </div>
//                     <h3>Knowledge AI</h3>
//                     <p>Your intelligent knowledge assistant</p>
//                 </div>

//                 <div className="auth-heading">
//                     <h2>Welcome back!</h2>
//                     <p>Sign in to continue to your account.</p>
//                 </div>

//                 <form onSubmit={handleLogin}>
//                     <div className="auth-form-group">
//                         <label>Email Address</label>
//                         <div className="auth-input">
//                             <Mail size={18} />
//                             <input
//                                 type="email"
//                                 placeholder="Enter your email"
//                                 required
//                             />
//                         </div>
//                     </div>

//                     <div className="auth-form-group">
//                         <label>Password</label>
//                         <div className="auth-input">
//                             <Lock size={18} />
//                             <input
//                                 type="password"
//                                 placeholder="Enter your password"
//                                 required
//                             />
//                         </div>
//                     </div>

//                     <div className="auth-options">
//                         <label>
//                             <input type="checkbox" />
//                             Remember me
//                         </label>

//                         <a href="#" onClick={(e) => e.preventDefault()}>
//                             Forgot password?
//                         </a>
//                     </div>

//                     <button type="submit" className="auth-submit">
//                         Sign In
//                     </button>
//                 </form>

//                 <div className="auth-footer">
//                     Don't have an account?
//                     <Link to="/signup"> Create account</Link>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default LoginPage;
import { Link } from 'react-router-dom';
import { Bot, Mail, Lock } from 'lucide-react';
import { useFormik } from 'formik';

import { loginValidationSchema } from '@/utils/validations/auth.validation';

interface LoginFormValues {
    email: string;
    password: string;
    rememberMe: boolean;
}

function LoginPage() {
    const formik = useFormik<LoginFormValues>({
        initialValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
        validationSchema: loginValidationSchema,
        onSubmit: (values) => {
            // Backend login API will be integrated here.
            console.log('Login form submitted:', values);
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
                    <p>Your intelligent knowledge assistant</p>
                </div>

                <div className="auth-heading">
                    <h2>Welcome back!</h2>
                    <p>Sign in to continue to your account.</p>
                </div>

                <form onSubmit={formik.handleSubmit}>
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
                                placeholder="Enter your password"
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

                    <div className="auth-options">
                        <label>
                            <input
                                type="checkbox"
                                name="rememberMe"
                                checked={formik.values.rememberMe}
                                onChange={formik.handleChange}
                            />
                            Remember me
                        </label>

                        <a href="#" onClick={(e) => e.preventDefault()}>
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={formik.isSubmitting}
                    >
                        Sign In
                    </button>
                </form>

                <div className="auth-footer">
                    Don't have an account?
                    <Link to="/signup"> Create account</Link>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;