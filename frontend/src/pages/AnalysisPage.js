import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, ArrowLeft, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AnalysisPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    family_history: false,
    stress_level: 5,
    thyroid_disorder: false,
    autoimmune_disease: false,
    hormonal_disorder: false
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('Image size should be less than 10MB');
        return;
      }
      
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!imageFile) {
      setError('Please upload a scalp image');
      return;
    }
    
    if (!formData.age || !formData.gender) {
      setError('Please fill in all required fields');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('image', imageFile);
      formDataToSend.append('age', parseInt(formData.age));
      formDataToSend.append('gender', formData.gender);
      formDataToSend.append('family_history', formData.family_history);
      formDataToSend.append('stress_level', parseInt(formData.stress_level));
      formDataToSend.append('thyroid_disorder', formData.thyroid_disorder);
      formDataToSend.append('autoimmune_disease', formData.autoimmune_disease);
      formDataToSend.append('hormonal_disorder', formData.hormonal_disorder);
      
      const response = await axios.post(`${API}/analyze`, formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      // Navigate to results page with data
      navigate('/results', { state: { result: response.data } });
      
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.response?.data?.detail || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4 hover:bg-slate-100"
            data-testid="back-button"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Alopecia <span className="gradient-text">Analysis</span>
          </h1>
          <p className="text-lg text-slate-600">
            Upload a scalp image and provide clinical information for comprehensive analysis
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3" data-testid="error-message">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Image Upload Section */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Upload Scalp Image</h2>
            
            <div className="space-y-4">
              <div 
                className="border-3 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-cyan-500 hover:bg-cyan-50/50 cursor-pointer"
                onClick={() => document.getElementById('image-upload').click()}
              >
                {imagePreview ? (
                  <div className="space-y-4">
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="max-w-full h-64 object-contain mx-auto rounded-lg shadow-md"
                      data-testid="image-preview"
                    />
                    <p className="text-sm text-slate-600">Click to change image</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="w-16 h-16 mx-auto text-slate-400" />
                    <div>
                      <p className="text-lg font-semibold text-slate-700">Click to upload scalp image</p>
                      <p className="text-sm text-slate-500 mt-1">PNG, JPG up to 10MB</p>
                    </div>
                  </div>
                )}
              </div>
              
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
                data-testid="image-upload-input"
              />
            </div>
          </div>

          {/* Clinical Data Section */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold mb-6 text-slate-800">Clinical Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Age */}
              <div className="space-y-2">
                <Label htmlFor="age" className="text-base font-semibold text-slate-700">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  min="1"
                  max="120"
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                  className="border-2 border-slate-200 rounded-lg p-3"
                  placeholder="Enter your age"
                  required
                  data-testid="age-input"
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label htmlFor="gender" className="text-base font-semibold text-slate-700">Gender *</Label>
                <Select 
                  value={formData.gender} 
                  onValueChange={(value) => setFormData({...formData, gender: value})}
                >
                  <SelectTrigger className="border-2 border-slate-200 rounded-lg p-3" data-testid="gender-select">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Stress Level */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="stress" className="text-base font-semibold text-slate-700">
                  Stress Level: {formData.stress_level}/10
                </Label>
                <input
                  id="stress"
                  type="range"
                  min="1"
                  max="10"
                  value={formData.stress_level}
                  onChange={(e) => setFormData({...formData, stress_level: e.target.value})}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
                  data-testid="stress-slider"
                />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Low</span>
                  <span>Moderate</span>
                  <span>High</span>
                </div>
              </div>

              {/* Medical Conditions */}
              <div className="md:col-span-2 space-y-4">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Medical History</h3>
                
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.family_history}
                      onChange={(e) => setFormData({...formData, family_history: e.target.checked})}
                      className="w-5 h-5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                      data-testid="family-history-checkbox"
                    />
                    <span className="text-slate-700 font-medium">Family history of alopecia or autoimmune disorders</span>
                  </label>
                  
                  <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.thyroid_disorder}
                      onChange={(e) => setFormData({...formData, thyroid_disorder: e.target.checked})}
                      className="w-5 h-5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                      data-testid="thyroid-checkbox"
                    />
                    <span className="text-slate-700 font-medium">Thyroid disorder (hypothyroidism/hyperthyroidism)</span>
                  </label>
                  
                  <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.autoimmune_disease}
                      onChange={(e) => setFormData({...formData, autoimmune_disease: e.target.checked})}
                      className="w-5 h-5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                      data-testid="autoimmune-checkbox"
                    />
                    <span className="text-slate-700 font-medium">Other autoimmune diseases (lupus, rheumatoid arthritis, etc.)</span>
                  </label>
                  
                  <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.hormonal_disorder}
                      onChange={(e) => setFormData({...formData, hormonal_disorder: e.target.checked})}
                      className="w-5 h-5 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                      data-testid="hormonal-checkbox"
                    />
                    <span className="text-slate-700 font-medium">Hormonal disorders (PCOS, menopause-related, etc.)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white px-12 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="analyze-button"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Analyze Now'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AnalysisPage;
