# Quick Start Guide

Get up and running in 5 minutes!

## Super Quick Start (Automated)

```bash
# 1. Clone and setup
git clone https://github.com/ifihan/flaskcon-af-2025.git
cd flaskcon-af-2025
chmod +x setup.sh
./setup.sh

# 2. Add your Vertex AI API key to .env
# Get it from: https://console.cloud.google.com

# 3. Run
source venv/bin/activate
python main.py
```

Visit [http://localhost:8080](http://localhost:8080)

## Manual Setup

### 1. Prerequisites

- Python 3.9+
- pip
- A Vertex AI API key ([Get it here](https://console.cloud.google.com))

### 2. Install

```bash
# Clone
git clone https://github.com/ifihan/flaskcon-af-2025.git
cd flaskcon-af-2025

# Create virtual environment
python3 -m venv venv

# Activate (Mac/Linux)
source venv/bin/activate

# Activate (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Configure

```bash
# Copy environment file
cp .env.example .env

# Edit .env and add your Vertex AI API key
# GOOGLE_CLOUD_PROJECT=your_api_key_here
```

### 4. Run

```bash
python main.py
```

Open [http://localhost:8080](http://localhost:8080) in your browser!

## Using the Application

1. **Paste your meeting transcript** into the text area
2. **Click "Generate Meeting Notes"**
3. **Get structured notes** with:
   - Summary
   - Key Points
   - Action Items
   - Decisions Made
   - Next Steps
4. **Copy to clipboard** with one click

## Example Transcript

Try this sample:

```
John: Hey team, let's discuss Q4 priorities.
Sarah: I think we should focus on the mobile redesign.
Mike: Agreed. The user feedback has been clear.
John: Good. Sarah, can you lead this?
Sarah: Yes, I'll have a proposal by Friday.
Mike: I'll support with user research by Wednesday.
John: Perfect. Let's reconvene next Monday.
```

## Deploy to Cloud (Optional)

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

Quick deploy:

```bash
# Build and deploy to Google Cloud Run
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/meeting-notes-app
gcloud run deploy meeting-notes-transcriber \
  --image gcr.io/YOUR_PROJECT_ID/meeting-notes-app \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GOOGLE_CLOUD_PROJECT=YOUR_API_KEY
```

## Troubleshooting

### Port already in use

```bash
# Change port in .env
PORT=8081
```

### Import errors

```bash
# Ensure virtual environment is activated
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows

# Reinstall dependencies
pip install -r requirements.txt
```

### API errors

- Verify your Vertex AI API key is correct
- Check [Google AI Studio](https://console.cloud.google.com) for quota limits
- Ensure you have internet connectivity

## Next Steps

- Read the [full README](README.md)
- Check the [tutorial site](docs/index.html)
- See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- Read [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment

## Need Help?

- [Open an issue](https://github.com/ifihan/flaskcon-af-2025/issues)
- [View the tutorial](https://ifihan.github.io/flaskcon-af-2025/)
- Check the [README](README.md)

---

Happy transcribing! 📝
