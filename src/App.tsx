import {useAuth} from "./features/auth/AuthContext.tsx";
import Dashboard from "./components/Dashboard/Dashboard.tsx";
import LoginMUI from "./components/LoginMUI/LoginMUI.tsx";

export default function App() {

    const { state: authState } = useAuth();

    if (!authState.user) return <LoginMUI />;
    if (authState.loading) return <div style={{padding:'2rem'}}>Chargement...</div>;
    if (!authState.loading)
        return (
            <Dashboard/>
        );
}
