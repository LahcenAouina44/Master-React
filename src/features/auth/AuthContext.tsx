import {createContext, type ReactNode, useContext, useReducer} from 'react';
import {type AuthAction, authReducer, type AuthState, initialState} from "./auth.reducer.ts";
interface AuthContextType {
    state: AuthState;
    dispatch: React.Dispatch<AuthAction>;
}


const AuthContext = createContext<AuthContextType | null>(null);


export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(authReducer, initialState);
    return (
        <AuthContext.Provider value={{ state, dispatch }}>
            {children}
        </AuthContext.Provider>
);
}



export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth doit être utilisé dans un AuthProvider');
    }
    return context;
}