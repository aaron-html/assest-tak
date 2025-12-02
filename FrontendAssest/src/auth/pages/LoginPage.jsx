import { useState, useEffect } from 'react';
import './LoginPage.css';
import { useAuthStore, useForm } from '../../hooks';
import Swal from 'sweetalert2';

    const loginFormFields = {
        loginEmail: '',
        loginPassword: ''
    }

    const registerFormFields = {
        registerName: '',
        registerLastName: '',
        registerEmail: '',
        registerPassword: '',
        registerPassword2: ''
    }

export const LoginPage = () => {

    const { startLogin, startRegister, errorMessage } = useAuthStore();

    const { loginEmail, loginPassword, onInputChange: onLoginInputChange } = useForm( loginFormFields );
    const { registerName, registerLastName, registerEmail, registerPassword, registerPassword2, onInputChange: onRegisterInputChange } = useForm( registerFormFields );

    const loginSubmit = ( event ) => {
        event.preventDefault();
        startLogin({ email: loginEmail, password: loginPassword });
    }

    const registerSubmit = ( event ) => {
        event.preventDefault();
        if ( registerPassword !== registerPassword2 ) return Swal.fire( 'Error', 'Las contraseñas no coinciden', 'error' );
        startRegister({ name: registerName, last_name: registerLastName, email: registerEmail, password: registerPassword });
    }

    useEffect(() => {
        if ( errorMessage !== undefined ) {
            Swal.fire( 'Error', errorMessage, 'error' );
        }
    }, [ errorMessage ]);

    const [isActive, setIsActive] = useState(false);

    const handleRegisterClick = () => {
        setIsActive(true);
    };

    const handleLoginClick = () => {
        setIsActive(false);
    };

  return (
  <div className='wrapper'>
    <div className={`container ${isActive ? 'active' : ''}`} id="container">
        <div className="form-container sign-up">
            <form onSubmit={ registerSubmit } >
                <h2>Crear cuenta</h2>
                <div className="social-icons">
                    <a href="#" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
                    <a href="#" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#" className="icon"><i className="fa-brands fa-github"></i></a>
                    <a href="#" className="icon"><i className="fa-brands fa-microsoft"></i></a>
                </div>
                <span>O utilice su correo electr&oacute;nico para registrarse</span>
                <input
                    required 
                    type="text" 
                    placeholder="Nombres" 
                    name='registerName' 
                    value={ registerName } 
                    onChange={ onRegisterInputChange }
                />
                <input
                    required 
                    type="text" 
                    placeholder="Apellidos" 
                    name='registerLastName' 
                    value={ registerLastName } 
                    onChange={ onRegisterInputChange }
                />
                <input
                    required 
                    type="email" 
                    placeholder="Correo electrónico" 
                    name='registerEmail' 
                    value={ registerEmail } 
                    onChange={ onRegisterInputChange }
                />
                <input
                    required 
                    type="password" 
                    placeholder="Contraseña" 
                    name='registerPassword' 
                    value={ registerPassword } 
                    onChange={ onRegisterInputChange }
                />
                <input
                    required 
                    type="password" 
                    placeholder="Confirmar contraseña" 
                    name='registerPassword2' 
                    value={ registerPassword2 } 
                    onChange={ onRegisterInputChange }
                />
                <button type='submit'>Registrarse</button>
            </form>
        </div>
        <div className="form-container sign-in">
            <form onSubmit={ loginSubmit } >
                <h1>Iniciar sesi&oacute;n</h1>
                <div className="social-icons">
                    <a href="#" className="icon"><i className="fa-brands fa-google-plus-g"></i></a>
                    <a href="#" className="icon"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#" className="icon"><i className="fa-brands fa-github"></i></a>
                    <a href="#" className="icon"><i className="fa-brands fa-microsoft"></i></a>
                </div>
                <span>O utiliza tu correo electr&oacute;nico y contraseña</span>
                <input
                    required 
                    type="email" 
                    placeholder="Correo electrónico" 
                    name='loginEmail' 
                    value={ loginEmail } 
                    onChange={ onLoginInputChange }
                />
                <input
                    required 
                    type="password" 
                    placeholder="Contraseña" 
                    name='loginPassword' 
                    value={ loginPassword } 
                    onChange={ onLoginInputChange }
                />
                <a href="#">¿Olvidaste tu contraseña?</a>
                <button type='submit' >Iniciar sesi&oacute;n</button>
            </form>
        </div>
        <div className="toggle-container">
            <div className="toggle">
                <div className="toggle-panel toggle-left">
                    <h1>Bienvenido de nuevo!</h1>
                    <p>Ingrese sus datos personales para utilizar todas las funciones del sitio</p>
                    <button className="hidden" id="login" onClick={handleLoginClick}>Iniciar sesi&oacute;n</button>
                </div>
                <div className="toggle-panel toggle-right">
                    <h1>Hola, Amigo!</h1>
                    <p>Regístrese con sus datos personales para utilizar todas las funciones del sitio</p>
                    <button className="hidden" id="register" onClick={handleRegisterClick}>Registrarse</button>
                </div>
            </div>
        </div>
    </div>
  </div>
  );
};
