# Apple Fitness Workout Screenshot OCR App

A web application that allows users to upload Apple Fitness workout screenshots, extracts workout data via OCR, and stores results in SQLite.

## Tech Stack

- **Frontend**: React 18 + Vite, Tailwind CSS, React Query, react-dropzone (TypeScript)
- **Backend**: Django + Django REST Framework, SQLite, pytesseract (OCR)

## Prerequisites

- Python 3.10+
- Node.js 18+
- Tesseract OCR

### Install Tesseract OCR

**macOS:**
```bash
brew install tesseract
```

**Ubuntu/Debian:**
```bash
sudo apt-get install tesseract-ocr
```

**Windows:**
Download from https://github.com/UB-Mannheim/tesseract/wiki

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run migrations:
   ```bash
   python manage.py migrate
   ```

5. Start the development server:
   ```bash
   python manage.py runserver
   ```

The backend will be running at http://localhost:8000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be running at http://localhost:5173

## Usage

1. Open http://localhost:5173 in your browser
2. Drag and drop an Apple Fitness workout screenshot onto the upload area
3. Review the extracted workout data
4. Edit any incorrectly extracted fields
5. Click "Save Workout" to store the workout
6. View saved workouts in the "History" tab

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/upload | Upload screenshot, run OCR, return extracted data |
| POST | /api/workouts | Save confirmed workout |
| GET | /api/workouts | List workouts (pagination) |
| GET | /api/workouts/:id | Get single workout |
| PATCH | /api/workouts/:id | Update workout |
| DELETE | /api/workouts/:id | Delete workout + file |

## Project Structure

```
apple-fitness-ocr/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── workouts/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── services/
│   │       ├── ocr.py
│   │       └── parser.py
│   ├── media/
│   │   └── uploads/
│   └── db.sqlite3
├── frontend/
│   ├── package.json
│   ├── src/
│   │   ├── App.tsx
│   │   ├── api/workouts.ts
│   │   ├── components/
│   │   │   ├── WorkoutUploader.tsx
│   │   │   ├── OCRPreview.tsx
│   │   │   ├── WorkoutList.tsx
│   │   │   └── WorkoutCard.tsx
│   │   └── pages/
│   │       ├── UploadPage.tsx
│   │       └── HistoryPage.tsx
│   └── index.html
└── README.md
```

## Supported Workout Data

The OCR parser can extract the following fields from Apple Fitness screenshots:

- Workout type (Outdoor Run, HIIT, Strength Training, etc.)
- Date
- Duration
- Active calories
- Total calories
- Distance and unit (KM/MI)
- Average heart rate
- Average pace

## Development

### Backend

The Django backend uses:
- Django REST Framework for API endpoints
- pytesseract for OCR processing
- Pillow for image handling
- django-cors-headers for CORS support

### Frontend

The React frontend uses:
- React Query for data fetching and caching
- react-dropzone for file uploads
- Tailwind CSS for styling
- React Router for navigation
