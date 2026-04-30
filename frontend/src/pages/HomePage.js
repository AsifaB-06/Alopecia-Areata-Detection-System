import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Activity, Brain, Shield, Zap } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'ANN-Powered Analysis',
      description: 'Advanced Artificial Neural Network analyzes scalp images with high precision'
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Clinical Data Integration',
      description: 'Combines image analysis with comprehensive patient medical history'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Early Detection',
      description: 'Identifies potential alopecia areata markers before visible symptoms'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Results',
      description: 'Get detailed analysis with visual heatmaps in seconds'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230891b2' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center fade-in">
            {/* Logo/Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 mb-8 shadow-lg">
              <Activity className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <span className="gradient-text">Alopecia Areata</span>
              <br />
              <span className="text-slate-800">Early Detection System</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              AI-powered early detection using advanced Artificial Neural Networks to analyze scalp images and clinical data for personalized risk assessment
            </p>
            
            <Button 
              data-testid="start-analysis-btn"
              onClick={() => navigate('/analyze')}
              className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white px-10 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl font-semibold"
            >
              Start Analysis
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-slate-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Advanced ML Technology
          </h2>
          <p className="text-center text-slate-600 mb-16 text-lg">
            Leveraging cutting-edge machine learning for accurate predictions
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover border border-slate-100"
                data-testid={`feature-card-${index}`}
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center mb-6 text-cyan-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-800">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-slate-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
              How It Works
            </h2>
            <p className="text-center text-slate-600 mb-16 text-lg">
              Three simple steps to get your personalized analysis
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                  1
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-800">Upload Scalp Image</h3>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    Take or upload a clear photo of your scalp showing the affected area
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                  2
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-800">Provide Clinical Data</h3>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    Fill in comprehensive medical history including age, family history, stress levels, and existing conditions
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                  3
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-800">Get Instant Analysis</h3>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    Receive detailed risk assessment with visual heatmaps and personalized recommendations
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <Button 
                data-testid="get-started-btn"
                onClick={() => navigate('/analyze')}
                className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg hover:shadow-xl font-semibold"
              >
                Get Started Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 mb-4">
            <Activity className="w-6 h-6" />
          </div>
          <p className="text-slate-300 mb-2">Alopecia Areata Detection System</p>
          <p className="text-slate-500 text-sm">AI-Powered Early Detection &amp; Risk Assessment</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
