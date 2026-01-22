import { Navbar } from "./components/layout";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "./components/common";
import { useToast } from "./hooks/useToast";
import About from "./pages/About.tsx";
import Home from './pages/Home.tsx';
import NotFound from "./pages/NotFound.tsx";
import JobApplications from "./components/jobApplication/JobApplications.tsx";
import Pipeline from "./components/pipeline/Pipeline.tsx";

export const App = () => {
    const { toasts, removeToast } = useToast();
    
    return (
        <>
            <Navbar />
            
            <main className="min-h-screen bg-gradient-to-br from-pink-50/30 via-white to-sky-50/30">
                <div className="container mx-auto px-4 py-8">
                    <Routes>
                        <Route index element={<Home/>} />
                        <Route path="about" element={<About/>} />
                        <Route path="pipeline" element={<Pipeline/>} />
                        <Route path="jobapplication" element={<JobApplications/>} />
                        <Route path="*" element={<NotFound/>} />
                    </Routes>
                </div>
            </main>
            
            <ToastContainer toasts={toasts} onClose={removeToast} />
        </>
    )
}

export default App
