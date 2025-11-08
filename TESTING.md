# Testing Guide

This guide covers testing strategies for the Meeting Notes Transcriber application.

## Quick Test

Test the app manually:

```bash
# 1. Start the app
python main.py

# 2. Open http://localhost:8080

# 3. Paste this test transcript:
John: Let's discuss the new feature.
Sarah: I can handle the frontend.
Mike: I'll work on the backend.
John: Great, let's aim for next Friday.

# 4. Click "Generate Meeting Notes"

# 5. Verify output includes:
# - Meeting Summary
# - Key Points
# - Action Items
# - Next Steps
```

## Manual Testing Checklist

### ✅ Functionality Tests

- [ ] App starts without errors
- [ ] Home page loads correctly
- [ ] Can paste transcript into text area
- [ ] "Generate Meeting Notes" button works
- [ ] Loading spinner appears during processing
- [ ] Results display correctly
- [ ] Copy to clipboard works
- [ ] Can process multiple transcripts in succession
- [ ] Error messages display for invalid input

### ✅ Edge Cases

- [ ] Empty transcript input
- [ ] Very short transcript (1 line)
- [ ] Very long transcript (1000+ lines)
- [ ] Special characters in transcript
- [ ] Transcript with only one speaker
- [ ] Transcript with many speakers
- [ ] Transcript without clear action items

### ✅ UI/UX Tests

- [ ] Page is responsive on mobile
- [ ] Page is responsive on tablet
- [ ] Page is responsive on desktop
- [ ] Buttons have hover states
- [ ] Loading states are clear
- [ ] Error states are user-friendly
- [ ] Colors and contrast are accessible
- [ ] Font sizes are readable

### ✅ Performance Tests

- [ ] Page loads in under 3 seconds
- [ ] Processing completes in under 10 seconds
- [ ] No memory leaks during repeated use
- [ ] Docker container starts quickly
- [ ] API responds to health checks

## Automated Testing (Future)

### Unit Tests Setup

```bash
# Install testing dependencies
pip install pytest pytest-flask pytest-cov

# Create tests directory
mkdir tests
touch tests/__init__.py
```

### Sample Test Structure

```python
# tests/test_app.py
import pytest
from app import create_app

@pytest.fixture
def client():
    app = create_app()
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_home_page(client):
    """Test home page loads"""
    response = client.get('/')
    assert response.status_code == 200
    assert b'Meeting Notes Transcriber' in response.data

def test_health_check(client):
    """Test health endpoint"""
    response = client.get('/health')
    assert response.status_code == 200
    assert response.json['status'] == 'healthy'

def test_transcribe_empty(client):
    """Test empty transcript returns error"""
    response = client.post('/transcribe',
                           json={'transcript': ''})
    assert response.status_code == 400
    assert 'error' in response.json

def test_transcribe_valid(client):
    """Test valid transcript returns notes"""
    transcript = "John: Let's meet next week. Sarah: Sure."
    response = client.post('/transcribe',
                           json={'transcript': transcript})
    assert response.status_code == 200
    assert 'notes' in response.json
```

### Run Tests

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=app

# Run specific test
pytest tests/test_app.py::test_home_page

# Run with verbose output
pytest -v
```

## Docker Testing

### Build and Test Container

```bash
# Build image
docker build -t meeting-notes-test .

# Run container
docker run -d -p 8080:8080 \
  -e GOOGLE_CLOUD_PROJECT=your_key \
  --name test-container \
  meeting-notes-test

# Wait a moment for startup
sleep 5

# Test health endpoint
curl http://localhost:8080/health

# Test transcribe endpoint
curl -X POST http://localhost:8080/transcribe \
  -H "Content-Type: application/json" \
  -d '{"transcript":"Test meeting transcript"}'

# Check logs
docker logs test-container

# Stop and remove
docker stop test-container
docker rm test-container
```

## Cloud Run Testing

### Test Deployed Service

```bash
# Get service URL
SERVICE_URL=$(gcloud run services describe meeting-notes-transcriber \
  --platform managed \
  --region us-central1 \
  --format 'value(status.url)')

# Test health endpoint
curl $SERVICE_URL/health

# Test home page
curl $SERVICE_URL/

# Test transcribe endpoint
curl -X POST $SERVICE_URL/transcribe \
  -H "Content-Type: application/json" \
  -d '{"transcript":"John: Test meeting. Sarah: Sounds good."}'
```

## Load Testing (Optional)

### Using Apache Bench

```bash
# Install apache bench (if not installed)
# Mac: brew install apache-bench
# Ubuntu: sudo apt-get install apache2-utils

# Test home page (100 requests, 10 concurrent)
ab -n 100 -c 10 http://localhost:8080/

# Test API endpoint
# First, create a test file
echo '{"transcript":"Test meeting"}' > test.json

# Run load test
ab -n 50 -c 5 -p test.json -T application/json \
  http://localhost:8080/transcribe
```

### Using Locust

```bash
# Install locust
pip install locust

# Create locustfile.py
cat > locustfile.py << 'EOF'
from locust import HttpUser, task, between

class MeetingNotesUser(HttpUser):
    wait_time = between(1, 3)

    @task
    def home_page(self):
        self.client.get("/")

    @task(3)
    def transcribe(self):
        self.client.post("/transcribe", json={
            "transcript": "John: Test. Sarah: Agreed."
        })

    @task(2)
    def health_check(self):
        self.client.get("/health")
EOF

# Run load test
locust -f locustfile.py
# Visit http://localhost:8089 to start test
```

## API Testing with curl

### Test All Endpoints

```bash
# Home page
curl http://localhost:8080/

# Health check
curl http://localhost:8080/health

# Transcribe - Valid
curl -X POST http://localhost:8080/transcribe \
  -H "Content-Type: application/json" \
  -d '{
    "transcript": "John: Lets discuss Q4. Sarah: I can lead mobile. Mike: I will support."
  }'

# Transcribe - Empty (should return 400)
curl -X POST http://localhost:8080/transcribe \
  -H "Content-Type: application/json" \
  -d '{"transcript": ""}'

# Transcribe - Missing field (should return 400)
curl -X POST http://localhost:8080/transcribe \
  -H "Content-Type: application/json" \
  -d '{}'
```

## Browser Testing

### Manual Browser Tests

Test in multiple browsers:

1. **Chrome/Edge**
   - Open DevTools (F12)
   - Check Console for errors
   - Check Network tab for failed requests
   - Test responsive design mode

2. **Firefox**
   - Open DevTools (F12)
   - Verify styling works correctly
   - Test form submission

3. **Safari**
   - Open Web Inspector
   - Test on actual iOS device if possible
   - Verify mobile responsiveness

4. **Mobile Browsers**
   - Test on actual device or emulator
   - Verify touch interactions
   - Check text area resizing

## Accessibility Testing

### Quick Checks

- [ ] Can navigate with keyboard only (Tab, Enter, Space)
- [ ] Screen reader can read all content
- [ ] Color contrast meets WCAG standards
- [ ] All interactive elements have focus states
- [ ] Images have alt text (if any added)
- [ ] Form inputs have labels
- [ ] Error messages are announced

### Tools

```bash
# Install axe-core for accessibility testing
npm install -g @axe-core/cli

# Run accessibility audit
axe http://localhost:8080
```

## Security Testing

### Basic Security Checks

```bash
# Test for common vulnerabilities

# 1. SQL Injection (should be safe, no DB)
curl -X POST http://localhost:8080/transcribe \
  -H "Content-Type: application/json" \
  -d '{"transcript": "'; DROP TABLE users; --"}'

# 2. XSS Attempt (should be sanitized)
curl -X POST http://localhost:8080/transcribe \
  -H "Content-Type: application/json" \
  -d '{"transcript": "<script>alert(1)</script>"}'

# 3. Extremely long input
curl -X POST http://localhost:8080/transcribe \
  -H "Content-Type: application/json" \
  -d "{\"transcript\": \"$(python3 -c 'print("A"*10000)')\"}"
```

## Continuous Integration

### GitHub Actions Testing (Future)

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v3

    - name: Set up Python
      uses: actions/setup-python@v4
      with:
        python-version: '3.11'

    - name: Install dependencies
      run: |
        pip install -r requirements.txt
        pip install pytest pytest-cov

    - name: Run tests
      run: pytest --cov=app

    - name: Test Docker build
      run: docker build -t test-image .
```

## Test Data

### Sample Meeting Transcripts

Create `test_data/` folder with sample transcripts:

```bash
mkdir test_data
```

**test_data/short_meeting.txt:**
```
John: Quick sync on project status.
Sarah: Everything on track.
John: Great, thanks team.
```

**test_data/long_meeting.txt:**
```
[Include a realistic 30+ line meeting transcript]
```

**test_data/action_items.txt:**
```
John: We need to fix the bug by Friday.
Sarah: I'll handle the frontend part.
Mike: I can review the PR by Thursday.
```

## Monitoring in Production

### Cloud Run Metrics

```bash
# View request count
gcloud monitoring metrics-explorer \
  --project=YOUR_PROJECT_ID \
  --metric-type=run.googleapis.com/request_count

# View error rate
gcloud run services logs read meeting-notes-transcriber \
  --region us-central1 \
  --filter="severity>=ERROR"

# View latency
gcloud run services describe meeting-notes-transcriber \
  --region us-central1 \
  --format="value(status.traffic.latestRevision)"
```

## Troubleshooting Tests

### Common Issues

**Tests fail locally:**
```bash
# Check virtual environment is activated
which python  # Should point to venv

# Reinstall dependencies
pip install -r requirements.txt

# Check environment variables
cat .env
```

**Docker tests fail:**
```bash
# Check Docker is running
docker ps

# Rebuild without cache
docker build --no-cache -t meeting-notes-test .

# Check container logs
docker logs test-container
```

**API tests timeout:**
```bash
# Check Vertex AI API key is valid
# Check internet connectivity
# Increase timeout in test
```

## Test Coverage Goals

- **Unit Tests**: 80%+ coverage
- **Integration Tests**: Key workflows covered
- **Manual Tests**: All features tested before release
- **Performance**: Sub-10s response time
- **Accessibility**: WCAG 2.1 Level AA

## Next Steps

1. Add pytest and write unit tests
2. Set up CI/CD with GitHub Actions
3. Add integration tests
4. Configure test coverage reporting
5. Add load testing to CI pipeline

---

Happy testing! 🧪
