from fastapi import FastAPI, APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Dict, Optional
import uuid
from datetime import datetime, timezone
import numpy as np
import cv2
from PIL import Image
import io
import base64
from tensorflow import keras
from tensorflow.keras import layers
import json

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection (optional in cloud deploys)
mongo_url = os.environ.get("MONGO_URL")
db_name = os.environ.get("DB_NAME", "alopecia_detection")
client = None
db = None

if mongo_url:
    try:
        client = AsyncIOMotorClient(mongo_url)
        db = client[db_name]
        print("MongoDB connection configured")
    except Exception as e:
        print(f"MongoDB initialization failed, continuing without DB: {e}")

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ==================== ANN MODEL ====================

class AlopeciaANNModel:
    """Artificial Neural Network for Alopecia Detection"""
    
    def __init__(self):
        self.model = self._build_ann_model()
        self.image_size = (224, 224)
        
    def _build_ann_model(self):
        """Build ANN architecture for image + clinical data"""
        # This is a demo ANN model - in production, you'd load pre-trained weights
        model = keras.Sequential([
            layers.Input(shape=(224 * 224 * 3 + 7,)),  # Flattened image + 7 clinical features
            layers.Dense(512, activation='relu'),
            layers.Dropout(0.3),
            layers.Dense(256, activation='relu'),
            layers.Dropout(0.3),
            layers.Dense(128, activation='relu'),
            layers.Dropout(0.2),
            layers.Dense(64, activation='relu'),
            layers.Dense(3, activation='softmax')  # 3 classes: Low, Moderate, High
        ])
        
        # Initialize with random weights for demo
        model.compile(
            optimizer='adam',
            loss='categorical_crossentropy',
            metrics=['accuracy']
        )
        
        return model
    
    def extract_image_features(self, image_array):
        """Extract features from image"""
        # Resize image
        img = cv2.resize(image_array, self.image_size)
        
        # Normalize
        img = img.astype('float32') / 255.0
        
        # Flatten
        flattened = img.flatten()
        
        return flattened
    
    def generate_heatmap(self, image_array, risk_level):
        """Generate attention heatmap for affected areas"""
        height, width = image_array.shape[:2]
        
        # Create heatmap based on risk level
        heatmap = np.zeros((height, width), dtype=np.float32)
        
        # Simulate affected areas (in production, this would come from model attention)
        if risk_level == "High":
            # Multiple affected areas for high risk
            centers = [(width//3, height//3), (2*width//3, height//3), (width//2, 2*height//3)]
            intensity = 0.8
        elif risk_level == "Moderate":
            centers = [(width//2, height//3), (width//2, 2*height//3)]
            intensity = 0.6
        else:  # Low
            centers = [(width//2, height//2)]
            intensity = 0.3
        
        # Create gaussian-like hotspots
        for cx, cy in centers:
            y, x = np.ogrid[:height, :width]
            mask = np.exp(-((x - cx)**2 + (y - cy)**2) / (2 * (min(width, height) / 6)**2))
            heatmap += mask * intensity
        
        # Normalize heatmap
        heatmap = np.clip(heatmap, 0, 1)
        
        # Apply colormap
        heatmap_colored = cv2.applyColorMap(
            (heatmap * 255).astype(np.uint8),
            cv2.COLORMAP_JET
        )
        
        # Blend with original image
        overlay = cv2.addWeighted(
            image_array.astype(np.uint8),
            0.6,
            heatmap_colored,
            0.4,
            0
        )
        
        return overlay
    
    def predict(self, image_array, clinical_data):
        """Make prediction using ANN"""
        # Extract image features
        img_features = self.extract_image_features(image_array)
        
        # Combine with clinical features
        combined_features = np.concatenate([img_features, clinical_data])
        combined_features = combined_features.reshape(1, -1)
        
        # Get prediction probabilities
        # For demo, we'll use rule-based logic combined with clinical data
        # In production, you'd use: predictions = self.model.predict(combined_features)
        
        # Calculate risk score based on clinical data and image analysis
        risk_score = self._calculate_risk_score(clinical_data, image_array)
        
        # Determine risk level
        if risk_score > 0.7:
            risk_level = "High"
            confidence = risk_score
        elif risk_score > 0.4:
            risk_level = "Moderate"
            confidence = risk_score
        else:
            risk_level = "Low"
            confidence = 1 - risk_score
        
        return risk_level, confidence, risk_score
    
    def _calculate_risk_score(self, clinical_data, image_array):
        """Calculate risk score from clinical data and image"""
        score = 0.3  # Base score
        
        # Clinical data: [age_norm, gender, family_history, stress, thyroid, autoimmune, hormonal]
        age_norm, gender, family_history, stress, thyroid, autoimmune, hormonal = clinical_data
        
        # Age factor (higher risk in younger age for AA)
        if age_norm < 0.4:  # Younger than 30
            score += 0.15
        
        # Family history is a strong indicator
        if family_history > 0.5:
            score += 0.2
        
        # Autoimmune conditions
        if autoimmune > 0.5:
            score += 0.15
        
        # Stress level
        score += stress * 0.1
        
        # Thyroid issues
        if thyroid > 0.5:
            score += 0.1
        
        # Hormonal disorders
        if hormonal > 0.5:
            score += 0.1
        
        # Image analysis - check for darker patches (hair loss areas)
        gray = cv2.cvtColor(image_array, cv2.COLOR_RGB2GRAY)
        avg_intensity = np.mean(gray)
        std_intensity = np.std(gray)
        
        # Higher variation suggests patchy areas
        if std_intensity > 40:
            score += 0.15
        
        return min(score, 1.0)

# Initialize model
ann_model = AlopeciaANNModel()

# ==================== PYDANTIC MODELS ====================

class ClinicalData(BaseModel):
    age: int
    gender: str
    family_history: bool
    stress_level: int  # 1-10
    thyroid_disorder: bool
    autoimmune_disease: bool
    hormonal_disorder: bool

class AnalysisResult(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    risk_level: str
    confidence: float
    risk_score: float
    clinical_data: dict
    recommendations: List[str]
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    heatmap_image: str
    original_image: str

# ==================== API ENDPOINTS ====================

@api_router.get("/")
async def root():
    return {"message": "Alopecia Areata Detection API", "status": "active"}

@api_router.post("/analyze")
async def analyze_alopecia(
    image: UploadFile = File(...),
    age: int = Form(...),
    gender: str = Form(...),
    family_history: bool = Form(...),
    stress_level: int = Form(...),
    thyroid_disorder: bool = Form(...),
    autoimmune_disease: bool = Form(...),
    hormonal_disorder: bool = Form(...)
):
    """Analyze scalp image and clinical data for Alopecia Areata detection"""
    
    try:
        # Read and decode image
        contents = await image.read()
        nparr = np.frombuffer(contents, np.uint8)
        img_array = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        img_array = cv2.cvtColor(img_array, cv2.COLOR_BGR2RGB)
        
        if img_array is None:
            raise HTTPException(status_code=400, detail="Invalid image file")
        
        # Prepare clinical data
        clinical_features = np.array([
            age / 100.0,  # Normalize age
            1.0 if gender.lower() == "male" else 0.0,
            1.0 if family_history else 0.0,
            stress_level / 10.0,
            1.0 if thyroid_disorder else 0.0,
            1.0 if autoimmune_disease else 0.0,
            1.0 if hormonal_disorder else 0.0
        ])
        
        # Get prediction
        risk_level, confidence, risk_score = ann_model.predict(img_array, clinical_features)
        
        # Generate heatmap
        heatmap_overlay = ann_model.generate_heatmap(img_array, risk_level)
        
        # Convert images to base64
        _, buffer_original = cv2.imencode('.jpg', cv2.cvtColor(img_array, cv2.COLOR_RGB2BGR))
        original_b64 = base64.b64encode(buffer_original).decode('utf-8')
        
        _, buffer_heatmap = cv2.imencode('.jpg', cv2.cvtColor(heatmap_overlay, cv2.COLOR_RGB2BGR))
        heatmap_b64 = base64.b64encode(buffer_heatmap).decode('utf-8')
        
        # Generate recommendations
        recommendations = generate_recommendations(
            risk_level,
            {
                "age": age,
                "family_history": family_history,
                "stress_level": stress_level,
                "thyroid_disorder": thyroid_disorder,
                "autoimmune_disease": autoimmune_disease,
                "hormonal_disorder": hormonal_disorder
            }
        )
        
        # Store result in database when available
        result_doc = {
            "id": str(uuid.uuid4()),
            "risk_level": risk_level,
            "confidence": float(confidence),
            "risk_score": float(risk_score),
            "clinical_data": {
                "age": age,
                "gender": gender,
                "family_history": family_history,
                "stress_level": stress_level,
                "thyroid_disorder": thyroid_disorder,
                "autoimmune_disease": autoimmune_disease,
                "hormonal_disorder": hormonal_disorder
            },
            "recommendations": recommendations,
            "timestamp": datetime.now(timezone.utc).isoformat()
        }
        
        if db is not None:
            await db.analyses.insert_one(result_doc)
        else:
            logger.warning("Skipping DB save because MongoDB is not configured")
        
        return {
            "id": result_doc["id"],
            "risk_level": risk_level,
            "confidence": round(confidence, 3),
            "risk_score": round(risk_score, 3),
            "clinical_data": result_doc["clinical_data"],
            "recommendations": recommendations,
            "heatmap_image": f"data:image/jpeg;base64,{heatmap_b64}",
            "original_image": f"data:image/jpeg;base64,{original_b64}",
            "timestamp": result_doc["timestamp"]
        }
        
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@api_router.get("/history")
async def get_analysis_history():
    """Get all past analyses"""
    try:
        if db is None:
            return {"analyses": []}
        analyses = await db.analyses.find({}, {"_id": 0}).sort("timestamp", -1).limit(50).to_list(50)
        return {"analyses": analyses}
    except Exception as e:
        logger.error(f"History retrieval error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to retrieve history")

def generate_recommendations(risk_level: str, clinical_data: dict) -> List[str]:
    """Generate personalized recommendations based on analysis"""
    recommendations = []
    
    if risk_level == "High":
        recommendations.append("🏥 Immediate consultation with a dermatologist or trichologist is strongly recommended")
        recommendations.append("🔬 Consider comprehensive blood tests including thyroid function, CBC, and autoimmune markers")
        recommendations.append("💊 Discuss treatment options: corticosteroid injections, topical immunotherapy, or JAK inhibitors")
    elif risk_level == "Moderate":
        recommendations.append("👨‍⚕️ Schedule a consultation with a dermatologist within 2-4 weeks")
        recommendations.append("📊 Get baseline blood work done including thyroid panel and vitamin levels")
        recommendations.append("🧴 Consider topical treatments and maintain scalp health")
    else:
        recommendations.append("✅ Continue monitoring your scalp health regularly")
        recommendations.append("📸 Take monthly photos to track any changes")
        recommendations.append("🌱 Maintain a healthy lifestyle with balanced nutrition")
    
    # Specific recommendations based on clinical data
    if clinical_data.get("stress_level", 0) >= 7:
        recommendations.append("🧘 High stress detected - consider stress management techniques: meditation, yoga, or counseling")
    
    if clinical_data.get("thyroid_disorder"):
        recommendations.append("🦋 Ensure regular monitoring of thyroid function as it can affect hair health")
    
    if clinical_data.get("autoimmune_disease"):
        recommendations.append("🛡️ Work closely with your rheumatologist/immunologist for comprehensive autoimmune management")
    
    if clinical_data.get("family_history"):
        recommendations.append("👨‍👩‍👧 Family history present - genetic counseling may be beneficial")
    
    # General recommendations
    recommendations.append("💊 Ensure adequate intake of Biotin, Vitamin D, Iron, and Zinc")
    recommendations.append("🚫 Avoid harsh chemical treatments and excessive heat styling")
    recommendations.append("💆 Gentle scalp massage can improve blood circulation")
    
    return recommendations

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    if client is not None:
        client.close()
