import './App.css';
import Desktop from './components/os/Desktop';
import ResumePreview from './components/showcase/ResumePreview';

function App() {
    if (/^\/resume\/?$/.test(window.location.pathname)) {
        return <ResumePreview />;
    }

    return (
        <div className="App">
            <Desktop />
        </div>
    );
}

export default App;
