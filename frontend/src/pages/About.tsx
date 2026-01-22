import { useNavigate } from "react-router-dom";
import { Button } from "../components/common";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl border border-pink-100/60 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-600 via-pink-500 to-sky-500 bg-clip-text text-transparent mb-6">
            About Job Applications
          </h1>
          
          <div className="space-y-6 text-gray-700">
            <p className="text-lg leading-relaxed">
              This application helps you organize and track your job applications with a clean, 
              design that emphasizes simplicity and functionality.
            </p>
            
            <div>
              <h2 className="text-2xl font-semibold bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent mb-3">Features</h2>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Create and manage multiple pipelines for different job search goals</li>
                <li>Track application status, priority, and important dates</li>
                <li>Organize applications by company, role, and location</li>
                <li>Clean, minimalist interface inspired by cherry blossoms and Mount Fuji</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-pink-100/60">
            <Button variant="primary" onClick={() => navigate('/pipeline')}>
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
