#!/bin/bash

echo "========================================"
echo "Alopecia Detection System - Mac/Linux Setup"
echo "========================================"
echo ""

echo "Step 1: Setting up Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..

echo ""
echo "Step 2: Setting up Frontend..."
cd frontend
yarn install
cd ..

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To run the application:"
echo "1. Start Backend: cd backend && source venv/bin/activate && uvicorn server:app --reload"
echo "2. Start Frontend: cd frontend && yarn start"
echo "3. Open browser to http://localhost:3000"
echo ""
