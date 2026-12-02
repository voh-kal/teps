import { useAuth } from './useAuth';
import config from '../config/api';

export function useCreateEvent() {
    const { isAuthenticated } = useAuth();
    
    const handleCreateEvent = () => {
        if (isAuthenticated) {
            window.location.href = `${config.API_BASE_URL}/users/general/dashboard`;
        } else {
            const redirect = '/create-event';
            window.location.href = `${config.API_BASE_URL}/sso/token?redirect=${encodeURIComponent(redirect)}`;
        }
    };

    return { handleCreateEvent, isAuthenticated };
}