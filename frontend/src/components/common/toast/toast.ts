import { toast } from 'react-toastify';

export const showToast = {
    success: (message?: string) =>
        toast.success(message || 'Operation successful'),

    error: (message?: string) =>
        toast.error(message || 'Something went wrong'),

    warning: (message?: string) =>
        toast.warning(message || 'Please check your input'),

    info: (message?: string) =>
        toast.info(message || 'Information'),
};