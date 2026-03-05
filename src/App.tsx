import {useAuth} from "./features/auth/AuthContext.tsx";
import Login from "./components/Login/Login.tsx";
import Dashboard from "./components/Dashboard/Dashboard.tsx";

export default function App() {

    const { state: authState } = useAuth();

    if (!authState.user) return <Login />;
    if (authState.loading) return <div style={{padding:'2rem'}}>Chargement...</div>;
    if (!authState.loading)
        return (
            <Dashboard/>
        );
}
