import { useDispatch, useSelector } from 'react-redux';
import { takApi } from '../api';
import { clearErrorMessage, onChecking, onLogin, onLogout, onLogoutCalendar } from '../store';

export const useAuthStore = () => {
    const { status, user, errorMessage } = useSelector( state => state.auth );
    const dispatch = useDispatch();

    const startLogin = async({ email, password }) => {
        dispatch( onChecking() );
        try {
            const { data } = await takApi.post( '/auth/login', { Email: email, Password: password } );
            localStorage.setItem( 'token', data.data.token );
            localStorage.setItem( 'token-init-date', new Date().getTime() );
            dispatch( onLogin({ name: data.UserName, uid: data.UserId }) );
        } catch (error) {
            dispatch( onLogout( 'Credenciales incorrectas' ) );
            setTimeout(() => {
                dispatch( clearErrorMessage() );
            }, 10);
        }
    }

    const startRegister = async({ name, last_name, email, password }) => {
        dispatch( onChecking() );
        try {
            const { data } = await takApi.post( '/auth/register', { UserName: `${name} ${last_name}`, FirstName: name, LastName: last_name, Email: email, Password: password, Password2: password } );
            localStorage.setItem( 'token', data.token );
            localStorage.setItem( 'token-init-date', new Date().getTime() );
            dispatch( onLogin({ name: data.UserName, uid: data.UserId }) );
        } catch (error) {
            dispatch( onLogout( error.response.data?.msg ) );
            setTimeout(() => {
                dispatch( clearErrorMessage() );
            }, 10);
        }
    }

    const checkAuthToken = async() => {
        const token = localStorage.getItem( 'token' );
        if ( !token ) return dispatch( onLogout() );

        try {
            const { data } = await takApi.get( '/auth/renew' );
            localStorage.setItem( 'token', data.token );
            localStorage.setItem( 'token-init-date', new Date().getTime() );
            dispatch( onLogin({ name: data.name, uid: data.uid }) );
        } catch (error) {
            localStorage.clear();
            dispatch( onLogout() );
        }
    }

    const startLogout = () => {
        localStorage.clear();
        dispatch( onLogoutCalendar() );
        dispatch( onLogout() );
    }

    return {
        // Propiedades
        status, 
        user, 
        errorMessage,

        // Métodos
        startLogin,
        startLogout,
        startRegister,
        checkAuthToken
    }
}