import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home, CheckCircle, AlertTriangle, XCircle, Download } from 'lucide-react';

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const buildReportHtml = (result) => {
  const cd = result.clinical_data;
  const riskClass =
    result.risk_level === 'Low'
      ? 'low'
      : result.risk_level === 'Moderate'
        ? 'moderate'
        : 'high';
  const recItems = (result.recommendations || [])
    .map((rec) => `<li>${escapeHtml(rec)}</li>`)
    .join('');

  const analysisDate = result.timestamp
    ? escapeHtml(new Date(result.timestamp).toLocaleString())
    : '—';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>Alopecia Analysis Report</title>
  <style>
    body { font-family: system-ui, -apple-system, Segoe UI, sans-serif; max-width: 900px; margin: 0 auto; padding: 24px; color: #1e293b; line-height: 1.5; }
    h1 { color: #0891b2; font-size: 1.75rem; margin-bottom: 0.25rem; }
    h2 { color: #0f172a; font-size: 1.15rem; margin-top: 1.5rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.35rem; }
    .meta { color: #64748b; font-size: 0.875rem; margin-bottom: 1.5rem; }
    .pill { display: inline-block; padding: 0.35rem 0.85rem; border-radius: 9999px; font-weight: 700; font-size: 1rem; }
    .low { background: #dcfce7; color: #15803d; }
    .moderate { background: #fef9c3; color: #a16207; }
    .high { background: #fee2e2; color: #b91c1c; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin: 16px 0; }
    .stat { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; }
    .stat label { display: block; font-size: 0.75rem; color: #64748b; margin-bottom: 4px; }
    .stat strong { font-size: 1.25rem; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    @media (max-width: 640px) { .grid2 { grid-template-columns: 1fr; } }
    figure { margin: 0; }
    figcaption { font-size: 0.8rem; color: #64748b; margin-top: 6px; }
    img { max-width: 100%; height: auto; border-radius: 8px; border: 1px solid #e2e8f0; }
    ul { padding-left: 1.25rem; margin: 0; }
    li { margin: 0.4rem 0; }
    .notice { background: #fffbeb; border: 1px solid #fbbf24; border-radius: 10px; padding: 14px; margin-top: 20px; font-size: 0.9rem; }
    @media print { body { padding: 12px; } }
  </style>
</head>
<body>
  <h1>Alopecia Areata — Analysis Report</h1>
  <p class="meta">
    Report ID: ${escapeHtml(result.id)}<br/>
    Analysis date: ${analysisDate}<br/>
    Generated: ${escapeHtml(new Date().toLocaleString())}
  </p>

  <h2>Risk assessment</h2>
  <p><span class="pill ${riskClass}">${escapeHtml(result.risk_level)} risk</span></p>
  <div class="stats">
    <div class="stat"><label>Confidence</label><strong>${escapeHtml(((result.confidence ?? 0) * 100).toFixed(1))}%</strong></div>
    <div class="stat"><label>Risk score</label><strong>${escapeHtml(((result.risk_score ?? 0) * 100).toFixed(1))}%</strong></div>
  </div>

  <h2>Visual analysis</h2>
  <div class="grid2">
    <figure>
      <figcaption>Original image</figcaption>
      <img src="${result.original_image}" alt="Original scalp"/>
    </figure>
    <figure>
      <figcaption>Heatmap overlay</figcaption>
      <img src="${result.heatmap_image}" alt="Heatmap analysis"/>
    </figure>
  </div>

  <h2>Clinical summary</h2>
  <div class="stats">
    <div class="stat"><label>Age</label><strong>${escapeHtml(cd.age)} years</strong></div>
    <div class="stat"><label>Gender</label><strong>${escapeHtml(cd.gender)}</strong></div>
    <div class="stat"><label>Stress level</label><strong>${escapeHtml(cd.stress_level)}/10</strong></div>
    <div class="stat"><label>Family history</label><strong>${cd.family_history ? 'Yes' : 'No'}</strong></div>
    <div class="stat"><label>Thyroid disorder</label><strong>${cd.thyroid_disorder ? 'Yes' : 'No'}</strong></div>
    <div class="stat"><label>Autoimmune disease</label><strong>${cd.autoimmune_disease ? 'Yes' : 'No'}</strong></div>
    <div class="stat"><label>Hormonal disorder</label><strong>${cd.hormonal_disorder ? 'Yes' : 'No'}</strong></div>
  </div>

  <h2>Recommendations</h2>
  <ul>${recItems}</ul>

  <div class="notice">
    <strong>Medical notice:</strong> This report is for screening and educational purposes only. It does not replace professional medical diagnosis. Consult a qualified dermatologist or healthcare provider.
  </div>
</body>
</html>`;
};

const ResultsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-600 mb-6">No analysis data found</p>
          <Button onClick={() => navigate('/analyze')} className="bg-gradient-to-r from-cyan-600 to-teal-600 text-white">
            Start New Analysis
          </Button>
        </div>
      </div>
    );
  }

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'Low':
        return <CheckCircle className="w-12 h-12 text-green-600" />;
      case 'Moderate':
        return <AlertTriangle className="w-12 h-12 text-yellow-600" />;
      case 'High':
        return <XCircle className="w-12 h-12 text-red-600" />;
      default:
        return null;
    }
  };

  const getRiskClass = (riskLevel) => {
    switch (riskLevel) {
      case 'Low':
        return 'risk-low';
      case 'Moderate':
        return 'risk-moderate';
      case 'High':
        return 'risk-high';
      default:
        return '';
    }
  };

  const downloadReport = () => {
    const html = buildReportHtml(result);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const safeDate = new Date().toISOString().slice(0, 10);
    const link = document.createElement('a');
    link.href = url;
    link.download = `alopecia-analysis-report-${safeDate}.html`;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 mb-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/analyze')}
              className="hover:bg-slate-100"
              data-testid="back-button"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              New Analysis
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="hover:bg-slate-100"
              data-testid="home-button"
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
            <Button
              variant="outline"
              onClick={downloadReport}
              className="border-2 border-cyan-600 text-cyan-700 hover:bg-cyan-50 font-semibold"
              data-testid="download-report-button"
            >
              <Download className="w-4 h-4 mr-2" />
              Download report
            </Button>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Analysis <span className="gradient-text">Results</span>
          </h1>
        </div>

        {/* Risk Assessment Card */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 mb-8">
          <div className="flex items-start gap-6 mb-6">
            <div className="flex-shrink-0">
              {getRiskIcon(result.risk_level)}
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2 text-slate-800">Risk Assessment</h2>
              <div className={`inline-block px-6 py-3 rounded-xl font-bold text-lg ${getRiskClass(result.risk_level)}`} data-testid="risk-level-badge">
                {result.risk_level} Risk
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-slate-50 rounded-xl p-6">
              <p className="text-sm text-slate-600 mb-2">Confidence Score</p>
              <p className="text-3xl font-bold text-slate-800">{(result.confidence * 100).toFixed(1)}%</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <p className="text-sm text-slate-600 mb-2">Risk Score</p>
              <p className="text-3xl font-bold text-slate-800">{(result.risk_score * 100).toFixed(1)}%</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6">
              <p className="text-sm text-slate-600 mb-2">Analysis Date</p>
              <p className="text-lg font-semibold text-slate-800">
                {new Date(result.timestamp).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Image Comparison */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-800">Visual Analysis</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-slate-700">Original Image</h3>
              <div className="rounded-xl overflow-hidden shadow-lg border-2 border-slate-200">
                <img 
                  src={result.original_image} 
                  alt="Original scalp" 
                  className="w-full h-auto"
                  data-testid="original-image"
                />
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-slate-700">ANN Heatmap Analysis</h3>
              <div className="rounded-xl overflow-hidden shadow-lg border-2 border-cyan-200">
                <img 
                  src={result.heatmap_image} 
                  alt="Heatmap analysis" 
                  className="w-full h-auto"
                  data-testid="heatmap-image"
                />
              </div>
              <p className="text-sm text-slate-600 mt-3 italic">
                Red/warm areas indicate higher probability of affected regions detected by the ANN model
              </p>
            </div>
          </div>
        </div>

        {/* Clinical Data Summary */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-800">Clinical Data Summary</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-slate-600 mb-1">Age</p>
              <p className="text-xl font-bold text-slate-800">{result.clinical_data.age} years</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-slate-600 mb-1">Gender</p>
              <p className="text-xl font-bold text-slate-800 capitalize">{result.clinical_data.gender}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-slate-600 mb-1">Stress Level</p>
              <p className="text-xl font-bold text-slate-800">{result.clinical_data.stress_level}/10</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-slate-600 mb-1">Family History</p>
              <p className="text-xl font-bold text-slate-800">{result.clinical_data.family_history ? 'Yes' : 'No'}</p>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-lg border-2 ${result.clinical_data.thyroid_disorder ? 'bg-yellow-50 border-yellow-300' : 'bg-slate-50 border-slate-200'}`}>
              <p className="font-semibold text-slate-800">Thyroid Disorder: {result.clinical_data.thyroid_disorder ? 'Yes' : 'No'}</p>
            </div>
            <div className={`p-4 rounded-lg border-2 ${result.clinical_data.autoimmune_disease ? 'bg-yellow-50 border-yellow-300' : 'bg-slate-50 border-slate-200'}`}>
              <p className="font-semibold text-slate-800">Autoimmune Disease: {result.clinical_data.autoimmune_disease ? 'Yes' : 'No'}</p>
            </div>
            <div className={`p-4 rounded-lg border-2 ${result.clinical_data.hormonal_disorder ? 'bg-yellow-50 border-yellow-300' : 'bg-slate-50 border-slate-200'}`}>
              <p className="font-semibold text-slate-800">Hormonal Disorder: {result.clinical_data.hormonal_disorder ? 'Yes' : 'No'}</p>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-800">Personalized Recommendations</h2>
          
          <div className="space-y-4">
            {result.recommendations.map((rec, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 rounded-lg bg-slate-50 hover:bg-cyan-50 border border-slate-200"
                data-testid={`recommendation-${index}`}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 text-white flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <p className="text-slate-700 leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-amber-900 mb-3">⚠️ Important Medical Notice</h3>
          <p className="text-amber-800 leading-relaxed">
            This AI-powered analysis is designed to assist in early detection and risk assessment. 
            It should NOT replace professional medical diagnosis. Please consult with a qualified 
            dermatologist or healthcare provider for proper evaluation, diagnosis, and treatment planning.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            onClick={() => navigate('/analyze')}
            className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-700 hover:to-teal-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg font-semibold"
            data-testid="new-analysis-button"
          >
            Start New Analysis
          </Button>
          <Button
            onClick={downloadReport}
            variant="outline"
            className="border-2 border-cyan-600 text-cyan-700 px-8 py-4 text-lg rounded-xl font-semibold hover:bg-cyan-50"
            data-testid="download-report-footer-button"
          >
            <Download className="w-4 h-4 mr-2" />
            Download report
          </Button>
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="border-2 border-slate-300 px-8 py-4 text-lg rounded-xl font-semibold hover:bg-slate-100"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
