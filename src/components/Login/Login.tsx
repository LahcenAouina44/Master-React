import {useLayoutEffect, useState} from 'react';
import {useAuth} from "../../features/auth/AuthContext.tsx";
import styles from './Login.module.css';
import api from '../../config/api/axios.ts'
import {useLocation, useNavigate} from "react-router-dom";
import type {User} from "../../data/entitites/User.ts";
export default function Login() {
    const { state, dispatch } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
    const from = (location.state as any)?.from || '/dashboard';

    useLayoutEffect(() => {
        if (state.user) navigate(from);
    }, [state.user, navigate, from]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        dispatch({ type: 'LOGIN_START' });
        try {
            const res = await api.get<User[]>(`/users?email=${email}`)
            const user = res.data[0];

            if (user.password !== password) {
                dispatch({ type: 'LOGIN_FAILURE', payload: 'Email ou mot de passe incorrect' });
                return;
            }
            dispatch({ type: 'LOGIN_SUCCESS', payload: user });
        } catch {
            dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur de connexion au serveur' });
        }
    }

    return (
        <div className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit}>
                <h1 className={styles.title}>TaskFlow</h1>
                <p className={styles.subtitle}>Connectez-vous pour continuer</p>
                {state.error && <div className={styles.error}>{state.error}</div>}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className={styles.input}
                    required
                />
                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className={styles.input}

                    required
                />
                <button
                    type="submit"
                    className={styles.button}
                    disabled={state.loading}
                >
                    {state.loading ? 'Connexion...' : 'Se connecter'}
                </button>
            </form>
        </div>
    );
}