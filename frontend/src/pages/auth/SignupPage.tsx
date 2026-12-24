// import { Link } from 'react-router-dom';
// import { Bot, User, Mail, Lock } from 'lucide-react';

// function SignupPage() {
//     const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();

//         // Backend signup API will be integrated here.
//         console.log('Signup form submitted');
//     };

//     return (
//         <div className="auth-container">
//             <div className="auth-card">
//                 <div className="auth-brand">
//                     <div className="auth-logo">
//                         <Bot size={28} />
//                     </div>
//                     <h3>Knowledge AI</h3>
//                     <p>Create your personal knowledge assistant</p>
//                 </div>

//                 <div className="auth-heading">
//                     <h2>Create Account</h2>
//                     <p>Get started with your AI knowledge assistant.</p>
//                 </div>

//                 <form onSubmit={handleSignup}>
//                     <div className="auth-form-group">
//                         <label>Full Name</label>
//                         <div className="auth-input">
//                             <User size={18} />
//                             <input
//                                 type="text"
//                                 placeholder="Enter your name"
//                                 required
//                             />
//                         </div>
//                     </div>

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
//                                 placeholder="Create password"
//                                 minLength={6}
//                                 required
//                             />
//                         </div>
//                     </div>

//                     <div className="auth-form-group">
//                         <label>Confirm Password</label>
//                         <div className="auth-input">
//                             <Lock size={18} />
//                             <input
//                                 type="password"
//                                 placeholder="Confirm password"
//                                 minLength={6}
//                                 required
//                             />
//                         </div>
//                     </div>

//                     <button type="submit" className="auth-submit">
//                         Create Account
//                     </button>
//                 </form>

//                 <div className="auth-footer">
//                     Already have an account?
//                     <Link to="/login"> Sign In</Link>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default SignupPage;

import { Link } from 'react-router-dom';
import { Bot, User, Mail, Lock } from 'lucide-react';
import { useFormik } from 'formik';

import { signupValidationSchema } from '@/utils/validations/auth.validation';

interface SignupFormValues {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

function SignupPage() {
    const formik = useFormik<SignupFormValues>({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: signupValidationSchema,
        onSubmit: (values) => {
            // Backend signup API will be integrated here.
            console.log('Signup form submitted:', values);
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

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={formik.isSubmitting}
                    >
                        Create Account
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
