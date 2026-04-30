# 🚀 Quick Start Installation Guide

## Step 1: Install Prerequisites (One-time setup)

### Windows:
1. **Python 3.11+**: Download from https://www.python.org/downloads/
   - ✅ Check "Add Python to PATH" during installation
2. **Node.js 18+**: Download from https://nodejs.org/ (LTS version)
3. **MongoDB**: Download from https://www.mongodb.com/try/download/community
   - During install, choose "Complete" and install as Windows Service
4. **Yarn**: Open Command Prompt and run:
   ```
   npm install -g yarn
   ```

### Mac:
```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install all prerequisites
brew install python@3.11
brew install node
brew install mongodb-community
npm install -g yarn
```

### Linux (Ubuntu/Debian):
```bash
# Python
sudo apt update
sudo apt install python3.11 python3.11-venv python3-pip

# Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org

# Yarn
npm install -g yarn
```

## Step 2: Extract and Setup Project

### Extract the ZIP file
```bash
# Navigate to extracted folder
cd alopecia-detection-complete
```

### Setup Backend
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows (Command Prompt):
venv\Scripts\activate
# Windows (PowerShell):
venv\Scripts\Activate.ps1
# Mac/Linux:
source venv/bin/activate

# Install Python packages (this may take 5-10 minutes)
pip install -r requirements.txt
```

### Setup Frontend
```bash
# Open new terminal
cd frontend

# Install Node packages (this may take 3-5 minutes)
yarn install
```

## Step 3: Run the Application

### Terminal 1 - Start Backend
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```
✅ You should see: "Uvicorn running on http://0.0.0.0:8001"

### Terminal 2 - Start Frontend
```bash
cd frontend
yarn start
```
✅ Browser should automatically open to http://localhost:3000

### Terminal 3 - MongoDB (if not running as service)
```bash
# Windows (if not installed as service):
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath C:\data\db

# Mac:
brew services start mongodb-community

# Linux:
sudo systemctl start mongod
```

## Step 4: Test the Application

1. Open browser to: http://localhost:3000
2. Click "Start Analysis"
3. Upload a test image
4. Fill in the form
5. Click "Analyze Now"
6. View results with heatmap!

## 🐛 Common Issues & Solutions

### Issue: "Python not found"
**Solution**: 
- Windows: Reinstall Python and check "Add to PATH"
- Mac/Linux: Try `python3` instead of `python`

### Issue: "Module not found" errors
**Solution**:
```bash
# Make sure virtual environment is activated (you should see (venv) in prompt)
# Then reinstall:
pip install -r requirements.txt
```

### Issue: "Port 8001 already in use"
**Solution**:
```bash
# Use different port:
uvicorn server:app --reload --host 0.0.0.0 --port 8002

# Update frontend/.env:
REACT_APP_BACKEND_URL=http://localhost:8002
```

### Issue: "MongoDB connection failed"
**Solution**:
```bash
# Test MongoDB is running:
mongosh
# If this works, MongoDB is running!

# If not, start MongoDB:
# Windows: net start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Issue: TensorFlow installation fails on Windows
**Solution**:
```bash
# Use CPU-only version:
pip install tensorflow-cpu==2.20.0
```

### Issue: "Command 'yarn' not found"
**Solution**:
```bash
npm install -g yarn
# Close and reopen terminal
```

## 📞 Need Help?

1. Check README.md for detailed documentation
2. Verify all prerequisites are installed correctly
3. Make sure MongoDB is running
4. Check that ports 3000 and 8001 are not in use

## ✅ Success Checklist

- [ ] Python 3.11+ installed
- [ ] Node.js 18+ installed
- [ ] MongoDB installed and running
- [ ] Yarn installed
- [ ] Backend dependencies installed (pip install)
- [ ] Frontend dependencies installed (yarn install)
- [ ] Backend running on port 8001
- [ ] Frontend running on port 3000
- [ ] Browser opens to application

**Once all checked, you're ready to use the app!** 🎉
