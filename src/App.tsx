import {useAuth} from "./features/auth/AuthContext.tsx";
import Dashboard from "./components/Dashboard/Dashboard.tsx";
import LoginBs from "./components/LoginBs/LoginBs.tsx";

export default function App() {

    const { state: authState } = useAuth();

    if (!authState.user) return <LoginBs />;
    if (authState.loading) return <div style={{padding:'2rem'}}>Chargement...</div>;
    if (!authState.loading)
        return (
            <Dashboard/>
        );
}
