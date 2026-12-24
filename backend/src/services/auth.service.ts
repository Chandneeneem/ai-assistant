import bcrypt from 'bcryptjs';
import User from '@/models/user.model';
import generateToken from '@/utils/generateToken';

interface SignupData {
    name: string;
    email: string;
    password: string;
}

interface LoginData {
    email: string;
    password: string;
}

export const signupService = async (data: SignupData) => {
    const existingUser = await User.findOne({ email: data.email });

    if (existingUser) {
        throw new Error('EMAIL_ALREADY_EXISTS');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
        name: data.name,
        email: data.email,
        password: hashedPassword,
    });

    const token = generateToken(user._id.toString());

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
        token,
    };
};

export const loginService = async (data: LoginData) => {
    const user = await User.findOne({ email: data.email }).select('+password');

    if (!user) {
        throw new Error('INVALID_CREDENTIALS');
    }

    const isPasswordValid = await bcrypt.compare(
        data.password,
        user.password
    );

    if (!isPasswordValid) {
        throw new Error('INVALID_CREDENTIALS');
    }

    const token = generateToken(user._id.toString());

    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
        token,
    };
};