# Meeting Notes Transcriber

A minimalistic AI-powered web application that transforms meeting transcripts into structured, professional notes using Flask and Google Cloud Vertex AI.

## Features

- **Smart Transcription**: Automatically analyzes meeting transcripts and generates structured notes
- **AI-Powered**: Uses Google Cloud Vertex AI to extract summaries, key points, action items, and decisions
- **Modern UI**: Clean, responsive interface that works on all devices
- **Cloud Ready**: Dockerized and ready to deploy on Google Cloud Run
- **Easy to Use**: Simple copy-paste interface with one-click note generation

## Project Structure

```
flaskcon-af-2025/
├── app/
│   ├── __init__.py           # Flask app initialization
│   ├── routes.py             # API routes and Vertex AI integration
│   ├── static/
│   │   └── css/
│   │       └── style.css     # Application styles
│   └── templates/
│       └── index.html        # Main application UI
├── docs/                     # GitHub Pages tutorial site
│   ├── index.html            # Tutorial and documentation
│   └── css/
│       └── style.css         # Tutorial site styles
├── Dockerfile                # Container configuration
├── requirements.txt          # Python dependencies
├── main.py                   # Application entry point
├── .env.example              # Environment variables template
└── README.md                 # This file
```

## Prerequisites

- Python 3.9 or higher
- A Google account (for Gemini API key)
- Docker (for containerization)
- Google Cloud account (for deployment)

## Getting Started

### 1. Get Gemini API Key

1. Visit [Google AI Studio](https://console.cloud.google.com)
2. Click "Create API Key"
3. Copy your API key and save it securely

### 2. Clone the Repository

```bash
git clone https://github.com/ifihan/flaskcon-af-2025.git
cd flaskcon-af-2025
```

### 3. Set Up Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate it (Mac/Linux)
source venv/bin/activate

# Activate it (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 4. Configure Environment Variables

```bash
# Copy the example env file
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
GOOGLE_CLOUD_PROJECT=your_your-project-id
PORT=8080
```

### 5. Run Locally

```bash
python main.py
```

Visit `http://localhost:8080` in your browser!

## Usage

1. Paste your meeting transcript into the text area
2. Click "Generate Meeting Notes"
3. Get structured notes with:
   - Meeting Summary
   - Key Points
   - Action Items
   - Decisions Made
   - Next Steps
4. Copy the notes to your clipboard with one click

### Example Transcript

```
John: Hey everyone, thanks for joining. Today we need to discuss the Q4 roadmap.
Sarah: I think we should prioritize the mobile app redesign.
Mike: Agreed. We've been getting a lot of feedback about the UI.
John: Great. Let's make that our top priority. Sarah, can you lead that initiative?
Sarah: Sure, I'll put together a proposal by next Friday.
John: Perfect. Mike, can you work on the user research?
Mike: Absolutely. I'll have initial findings by Wednesday.
```

## Deploy to Google Cloud Run

### 1. Install Google Cloud CLI

Download and install from [cloud.google.com/sdk](https://cloud.google.com/sdk/docs/install)

```bash
# Initialize gcloud
gcloud init

# Authenticate
gcloud auth login
```

### 2. Create a Google Cloud Project

```bash
# Create project (use a unique project ID)
gcloud projects create your-project-id

# Set as active project
gcloud config set project your-project-id

# Enable required APIs
gcloud services enable cloudbuild.googleapis.com run.googleapis.com
```

### 3. Build and Deploy

```bash
# Build the container
gcloud builds submit --tag gcr.io/your-project-id/meeting-notes-app

# Deploy to Cloud Run
gcloud run deploy meeting-notes-transcriber \
  --image gcr.io/your-project-id/meeting-notes-app \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GOOGLE_CLOUD_PROJECT=your_api_key_here
```

Replace:
- `your-project-id` with your actual Google Cloud project ID
- `your_api_key_here` with your Gemini API key

### 4. Access Your App

After deployment, you'll receive a URL like:
```
https://meeting-notes-transcriber-xxxxx.run.app
```

Your app is now live!

## Docker

### Build Locally

```bash
docker build -t meeting-notes-app .
```

### Run with Docker

```bash
docker run -p 8080:8080 \
  -e GOOGLE_CLOUD_PROJECT=your_api_key_here \
  meeting-notes-app
```

## GitHub Pages Tutorial

This repository includes a comprehensive tutorial site in the `docs/` folder.

To enable GitHub Pages:

1. Go to your repository settings
2. Navigate to "Pages" section
3. Under "Source", select "Deploy from a branch"
4. Choose `main` branch and `/docs` folder
5. Click "Save"

Your tutorial site will be live at: `https://yourusername.github.io/flaskcon-af-2025/`

## Tech Stack

- **Backend**: Flask (Python web framework)
- **AI/ML**: Google Cloud Vertex AI Pro (AI model)
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Containerization**: Docker
- **Deployment**: Google Cloud Run
- **Documentation**: GitHub Pages

## API Endpoints

### `GET /`
Returns the main application interface

### `POST /transcribe`
Processes meeting transcript and returns structured notes

**Request Body:**
```json
{
  "transcript": "Your meeting transcript here..."
}
```

**Response:**
```json
{
  "notes": "Formatted meeting notes with markdown..."
}
```

### `GET /health`
Health check endpoint

**Response:**
```json
{
  "status": "healthy"
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GOOGLE_CLOUD_PROJECT` | Your Google Cloud Vertex AI API key | Yes |
| `PORT` | Port for the application (default: 8080) | No |

## Development

### Project Decisions

- **Flask over FastAPI**: Chosen for simplicity and extensive documentation for beginners
- **Vertex AI Gemini**: Free tier available, excellent for text analysis tasks
- **Vanilla JS**: No framework overhead, faster load times
- **Cloud Run**: Serverless, auto-scaling, pay-per-use pricing

### Future Enhancements

- [ ] File upload support (PDF, DOCX, TXT)
- [ ] Multiple export formats (PDF, Markdown, DOCX)
- [ ] Meeting templates for different types of meetings
- [ ] User authentication and saved notes
- [ ] Websocket support for real-time transcription
- [ ] Multi-language support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built for FlaskCon Africa 2025
- Powered by Google Cloud Vertex AI
- Inspired by the need for better meeting documentation

## Support

If you have any questions or run into issues:

1. Check the [tutorial site](https://ifihan.github.io/flaskcon-af-2025/)
2. Open an issue on GitHub
3. Reach out to the maintainers

## Author

**ifihan**

- GitHub: [@ifihan](https://github.com/ifihan)

---

Made with ❤️ for FlaskCon Africa 2025
