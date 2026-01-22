import { useNavigate } from "react-router-dom";
import { Button } from "../components/common";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 via-pink-500 to-sky-500 bg-clip-text text-transparent mb-4">
            Job Applications
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Organize and track your job applications with elegance and precision
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="primary" size="lg" onClick={() => navigate('/pipeline')}>
              View Pipelines
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/about')}>
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-pink-100/60 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-300 to-pink-400 rounded-2xl flex items-center justify-center mb-4 shadow-md">
              <span className="text-white text-2xl">📋</span>
            </div>
            <h3 className="text-xl font-semibold bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent mb-2">Organize</h3>
            <p className="text-gray-600">
              Create pipelines to organize your job applications by category or goal.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-sky-100/60 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl flex items-center justify-center mb-4 shadow-md">
              <span className="text-white text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold bg-gradient-to-r from-sky-600 to-blue-500 bg-clip-text text-transparent mb-2">Track</h3>
            <p className="text-gray-600">
              Monitor your application status, priority, and follow-up dates.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-pink-100/60 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-300 to-pink-400 rounded-2xl flex items-center justify-center mb-4 shadow-md">
              <span className="text-white text-2xl">✨</span>
            </div>
            <h3 className="text-xl font-semibold bg-gradient-to-r from-pink-600 to-pink-500 bg-clip-text text-transparent mb-2">Succeed</h3>
            <p className="text-gray-600">
              Stay organized and never miss an important follow-up or opportunity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
