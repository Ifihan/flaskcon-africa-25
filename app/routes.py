from flask import Blueprint, render_template, request, jsonify
import vertexai
from vertexai.preview.generative_models import GenerativeModel
import os

bp = Blueprint("main", __name__)

# Configure Vertex AI
project_id = os.getenv("GOOGLE_CLOUD_PROJECT")
location = os.getenv("GOOGLE_CLOUD_LOCATION", "us-central1")

vertexai.init(project=project_id, location=location)
model = GenerativeModel("gemini-2.5-flash")


@bp.route("/")
def index():
    return render_template("index.html")


@bp.route("/transcribe", methods=["POST"])
def transcribe():
    try:
        # Get the transcript from the request
        data = request.get_json()
        transcript = data.get("transcript", "")

        if not transcript:
            return jsonify({"error": "No transcript provided"}), 400

        # Create the prompt for Vertex AI
        prompt = f"""
You are a professional meeting notes assistant. Analyze the following meeting transcript and provide a well-structured summary in the following format:

**Meeting Summary**
[Provide a brief 2-3 sentence overview of the meeting]

**Key Points**
- [List the main discussion points]
- [Each point should be clear and concise]

**Action Items**
- [List all action items with responsible parties if mentioned]
- [Format: Action item - Person responsible (if mentioned)]

**Decisions Made**
- [List any decisions that were made during the meeting]

**Next Steps**
- [List the next steps or follow-up items]

Here is the transcript:

{transcript}
"""

        # Generate the meeting notes
        response = model.generate_content(prompt)
        meeting_notes = response.text

        return jsonify({"notes": meeting_notes})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@bp.route("/health")
def health():
    return jsonify({"status": "healthy"}), 200
