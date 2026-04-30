# AI-Powered Alopecia Areata Detection System

An advanced machine learning system using Artificial Neural Networks (ANN) to detect and predict Alopecia Areata from scalp images combined with clinical data.

## 🎯 Features

- **ANN-Powered Image Analysis**: Custom artificial neural network for scalp image processing
- **Clinical Data Integration**: Combines image analysis with comprehensive patient history
- **Visual Heatmaps**: Shows affected areas with color-coded intensity
- **Risk Assessment**: Provides Low/Moderate/High risk predictions
- **Personalized Recommendations**: Generates tailored medical advice based on analysis
- **Modern Medical UI**: Professional interface with cyan/teal theme

## 🏗️ Tech Stack

### Backend
- Python 3.11+
- FastAPI (Web framework)
- TensorFlow/Keras (ANN model)
- OpenCV (Image processing)
- MongoDB (Database)
- Motor (Async MongoDB driver)

### Frontend
- React 19
- Tailwind CSS
- Shadcn UI components
- Axios (API client)
- React Router (Navigation)

## 📋 Prerequisites

Before you begin, ensure you have installed:

1. **Python 3.11+** - [Download](https://www.python.org/downloads/)
2. **Node.js 18+** - [Download](https://nodejs.org/)
3. **Yarn** - Install via: `npm install -g yarn`
4. **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
5. **Visual Studio Code** (recommended) - [Download](https://code.visualstudio.com/)

## 🚀 Installation

### 1. Clone/Extract the Project

```bash
# Extract the zip file or navigate to project directory
cd alopecia-detection-complete
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
yarn install

# Install Shadcn UI components
npx shadcn-ui@latest init
npx shadcn-ui@latest add button input label select
```

### 4. Database Setup

**Option A - Local MongoDB:**
```bash
# Start MongoDB service
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

**Option B - MongoDB Atlas (Cloud):**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `backend/.env` with your connection string

## 🏃 Running the Application

You need 3 terminal windows:

### Terminal 1 - MongoDB (if running locally)
```bash
mongod
```

### Terminal 2 - Backend
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

### Terminal 3 - Frontend
```bash
cd frontend
yarn start
```

### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8001/api/
- **API Documentation**: http://localhost:8001/docs

## 📁 Project Structure

```
alopecia-detection-complete/
├── backend/
│   ├── server.py           # Main FastAPI application with ANN model
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.js        # Landing page
│   │   │   ├── AnalysisPage.js    # Upload & form page
│   │   │   └── ResultsPage.js     # Results display
│   │   ├── components/ui/         # Shadcn UI components
│   │   ├── App.js                 # Main app component
│   │   ├── App.css                # Global styles
│   │   └── index.js               # Entry point
│   ├── package.json       # Node dependencies
│   ├── tailwind.config.js # Tailwind configuration
│   └── .env              # Frontend environment variables
│
└── README.md             # This file
```

## 🎯 How to Use

1. **Start the application** (all three terminals running)
2. **Open browser** to http://localhost:3000
3. **Click "Start Analysis"**
4. **Upload a scalp image** (clear photo showing affected area)
5. **Fill clinical information**:
   - Age and gender
   - Stress level (1-10)
   - Medical history checkboxes
6. **Click "Analyze Now"**
7. **View results** with:
   - Risk level (Low/Moderate/High)
   - Confidence score
   - Original vs. Heatmap comparison
   - Personalized recommendations

## 🔧 Configuration

### Backend (.env)
```env
MONGO_URL=mongodb://localhost:27017    # MongoDB connection
DB_NAME=alopecia_detection             # Database name
CORS_ORIGINS=http://localhost:3000     # Allowed origins
```

### Frontend (.env)
```env
REACT_APP_BACKEND_URL=http://localhost:8001  # Backend API URL
WDS_SOCKET_PORT=3000                         # WebSocket port
```

## 🧪 Testing

### Test Backend API
```bash
curl http://localhost:8001/api/
# Should return: {"message":"Alopecia Areata Detection API","status":"active"}
```

### Test with Sample Data
```python
# Create test_api.py
import requests

files = {'image': open('scalp_image.jpg', 'rb')}
data = {
    'age': 28,
    'gender': 'female',
    'family_history': True,
    'stress_level': 7,
    'thyroid_disorder': False,
    'autoimmune_disease': True,
    'hormonal_disorder': False
}

response = requests.post('http://localhost:8001/api/analyze', files=files, data=data)
print(response.json())
```

## 🐛 Troubleshooting

### TensorFlow Installation Issues (Windows)
```bash
# Use CPU-only version
pip install tensorflow-cpu==2.20.0
```

### Port Already in Use
```bash
# Backend: Change port in uvicorn command
uvicorn server:app --reload --host 0.0.0.0 --port 8002

# Update frontend/.env accordingly
REACT_APP_BACKEND_URL=http://localhost:8002
```

### MongoDB Connection Issues
```bash
# Test connection
mongosh
# Should connect successfully
```

### Frontend Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules yarn.lock
yarn install
```

## 📚 ANN Model Details

The system uses a custom Artificial Neural Network:

**Architecture:**
- Input Layer: 150,535 neurons (224×224×3 image + 7 clinical features)
- Hidden Layer 1: 512 neurons (ReLU activation)
- Dropout: 30%
- Hidden Layer 2: 256 neurons (ReLU activation)
- Dropout: 30%
- Hidden Layer 3: 128 neurons (ReLU activation)
- Dropout: 20%
- Hidden Layer 4: 64 neurons (ReLU activation)
- Output Layer: 3 neurons (Softmax - Low/Moderate/High)

**Features:**
- Image preprocessing and normalization
- Clinical data normalization
- Hybrid prediction combining both inputs
- Gaussian heatmap generation for visualization

## 🔒 Important Medical Disclaimer

This AI-powered system is designed for educational and screening purposes only. It should **NOT** replace professional medical diagnosis. Always consult with qualified healthcare providers for proper evaluation, diagnosis, and treatment.

## 🛠️ Development

### Adding New Clinical Fields

1. **Backend** (server.py):
```python
# Add parameter to analyze endpoint
new_field: bool = Form(...)

# Add to clinical_features array
clinical_features = np.array([
    # ... existing features
    1.0 if new_field else 0.0
])
```

2. **Frontend** (AnalysisPage.js):
```javascript
// Add to state
const [formData, setFormData] = useState({
    // ... existing fields
    new_field: false
});

// Add input field
<Checkbox 
    name="new_field" 
    checked={formData.new_field}
    onChange={(e) => setFormData({...formData, new_field: e.target.checked})}
/>
```

### Modifying Risk Calculation

Edit `_calculate_risk_score()` in server.py:
```python
def _calculate_risk_score(self, clinical_data, image_array):
    score = 0.3  # Adjust base score
    
    # Modify weights
    if family_history > 0.5:
        score += 0.3  # Increase weight
    
    return min(score, 1.0)
```

## 📝 License

This project is provided for educational purposes.

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the API documentation at http://localhost:8001/docs
3. Ensure all dependencies are properly installed

## 🎓 Learn More

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [TensorFlow/Keras Guide](https://www.tensorflow.org/guide/keras)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Built with ❤️ using ANN technology for early alopecia detection**
