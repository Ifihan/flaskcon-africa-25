# Deployment Guide

This guide covers deploying the Meeting Notes Transcriber to Google Cloud Run.

## Prerequisites

1. **Google Cloud Account**: [Sign up here](https://cloud.google.com/free)
2. **Google Cloud CLI**: [Install guide](https://cloud.google.com/sdk/docs/install)
3. **Vertex AI API Key**: [Get it here](https://console.cloud.google.com)
4. **Docker**: [Install Docker](https://docs.docker.com/get-docker/) (optional, for local testing)

## Step-by-Step Deployment

### 1. Install and Configure Google Cloud CLI

```bash
# Install gcloud (if not already installed)
# Visit: https://cloud.google.com/sdk/docs/install

# Initialize gcloud
gcloud init

# Authenticate
gcloud auth login

# Set your project (replace with your project ID)
gcloud config set project YOUR_PROJECT_ID
```

### 2. Create a New Google Cloud Project

```bash
# Create project (use a unique ID)
gcloud projects create meeting-notes-transcriber-123 \
  --name="Meeting Notes Transcriber"

# Set as active project
gcloud config set project meeting-notes-transcriber-123

# Enable required APIs
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

### 3. Set Up Billing

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Navigate to Billing
3. Link a billing account to your project

**Note**: Google Cloud offers $300 in free credits for new users!

### 4. Build and Push Container

```bash
# Configure Docker to use gcloud as credential helper
gcloud auth configure-docker

# Build the container
gcloud builds submit --tag gcr.io/meeting-notes-transcriber-123/meeting-notes-app

# This will:
# - Upload your code to Google Cloud
# - Build the Docker container
# - Store it in Google Container Registry
```

**Alternative: Build locally with Docker**

```bash
# Build locally
docker build -t gcr.io/meeting-notes-transcriber-123/meeting-notes-app .

# Push to Google Container Registry
docker push gcr.io/meeting-notes-transcriber-123/meeting-notes-app
```

### 5. Deploy to Cloud Run

```bash
# Deploy the container
gcloud run deploy meeting-notes-transcriber \
  --image gcr.io/meeting-notes-transcriber-123/meeting-notes-app \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GOOGLE_CLOUD_PROJECT=YOUR_GOOGLE_CLOUD_PROJECT_HERE \
  --memory 512Mi \
  --cpu 1 \
  --timeout 60 \
  --max-instances 10
```

**Configuration options explained:**
- `--platform managed`: Use fully managed Cloud Run
- `--region us-central1`: Deploy to US Central region (change as needed)
- `--allow-unauthenticated`: Make the app publicly accessible
- `--set-env-vars`: Set environment variables
- `--memory 512Mi`: Allocate 512MB memory
- `--cpu 1`: Allocate 1 CPU
- `--timeout 60`: 60-second request timeout
- `--max-instances 10`: Maximum 10 concurrent instances

### 6. Get Your Deployment URL

After deployment, Cloud Run will output a URL like:

```
https://meeting-notes-transcriber-xxxxxxxxxxxxx-uc.a.run.app
```

Visit this URL to access your deployed application!

## Environment Variables

### Required

- `GOOGLE_CLOUD_PROJECT`: Your Google Cloud Vertex AI API key

### Optional

- `PORT`: Port number (default: 8080, automatically set by Cloud Run)

## Updating Your Deployment

To update your application:

```bash
# 1. Make your changes to the code

# 2. Rebuild the container
gcloud builds submit --tag gcr.io/meeting-notes-transcriber-123/meeting-notes-app

# 3. Deploy the new version
gcloud run deploy meeting-notes-transcriber \
  --image gcr.io/meeting-notes-transcriber-123/meeting-notes-app \
  --platform managed \
  --region us-central1
```

Cloud Run will automatically do a rolling update with zero downtime!

## Managing Environment Variables

### Update environment variables without redeploying:

```bash
gcloud run services update meeting-notes-transcriber \
  --set-env-vars GOOGLE_CLOUD_PROJECT=new_api_key_here \
  --region us-central1
```

### View current environment variables:

```bash
gcloud run services describe meeting-notes-transcriber \
  --region us-central1 \
  --format="value(spec.template.spec.containers[0].env)"
```

## Monitoring and Logs

### View logs:

```bash
gcloud run services logs read meeting-notes-transcriber \
  --region us-central1 \
  --limit 50
```

### Stream logs in real-time:

```bash
gcloud run services logs tail meeting-notes-transcriber \
  --region us-central1
```

### View metrics:

Visit [Cloud Console](https://console.cloud.google.com/run) and select your service to see:
- Request count
- Request latency
- Container instance count
- CPU and memory utilization

## Custom Domain

To use a custom domain:

```bash
# Map your domain
gcloud run domain-mappings create \
  --service meeting-notes-transcriber \
  --domain your-domain.com \
  --region us-central1
```

Then follow the instructions to verify domain ownership.

## Cost Optimization

Cloud Run pricing is based on:
- **Requests**: $0.40 per million requests
- **CPU**: $0.00002400 per vCPU-second
- **Memory**: $0.00000250 per GiB-second

**Free tier includes:**
- 2 million requests per month
- 360,000 GiB-seconds of memory
- 180,000 vCPU-seconds of compute

**Tips to minimize costs:**
1. Use `--min-instances 0` (default) to scale to zero when idle
2. Set appropriate `--max-instances` to control maximum spend
3. Optimize memory allocation (512Mi is often sufficient)
4. Use `--cpu-throttling` for better cost efficiency

## Troubleshooting

### Container fails to build

```bash
# Check build logs
gcloud builds log YOUR_BUILD_ID

# Common fixes:
# - Verify Dockerfile syntax
# - Check requirements.txt for incompatible packages
# - Ensure all files are committed
```

### Service fails to deploy

```bash
# Check service status
gcloud run services describe meeting-notes-transcriber \
  --region us-central1

# Common fixes:
# - Verify GOOGLE_CLOUD_PROJECT is set correctly
# - Check that port 8080 is exposed in Dockerfile
# - Review application logs for errors
```

### Application errors

```bash
# View recent logs
gcloud run services logs read meeting-notes-transcriber \
  --region us-central1 \
  --limit 100

# Common fixes:
# - Verify API key is valid
# - Check Vertex AI API quotas
# - Review application error messages
```

## Security Best Practices

1. **Protect API Keys**
   - Never commit API keys to git
   - Use Cloud Secret Manager for production
   - Rotate keys regularly

2. **Enable Authentication** (for production)
   ```bash
   gcloud run services update meeting-notes-transcriber \
     --no-allow-unauthenticated \
     --region us-central1
   ```

3. **Use Identity and Access Management (IAM)**
   - Grant minimal necessary permissions
   - Use service accounts
   - Enable audit logging

4. **Monitor Usage**
   - Set up billing alerts
   - Monitor API quotas
   - Review security logs regularly

## Alternative Deployment Options

### Deploy with Cloud Run Button

Add this to your README for one-click deployment:

```markdown
[![Run on Google Cloud](https://deploy.cloud.run/button.svg)](https://deploy.cloud.run)
```

### Deploy via GitHub Actions

See `.github/workflows/deploy.yml` for CI/CD setup.

### Deploy to Other Platforms

This application can also be deployed to:
- **Heroku**: Use `heroku.yml`
- **AWS ECS**: Use existing Dockerfile
- **Azure Container Apps**: Use existing Dockerfile
- **Railway**: Direct git integration
- **Render**: Direct git integration

## Getting Help

- [Cloud Run Documentation](https://cloud.google.com/run/docs)
- [Cloud Run Pricing](https://cloud.google.com/run/pricing)
- [Vertex AI API Documentation](https://ai.google.dev/docs)
- [Project Issues](https://github.com/ifihan/flaskcon-af-2025/issues)

---

Happy deploying! 🚀
