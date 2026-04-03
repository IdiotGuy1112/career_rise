# CareerRise

CareerRise is a full-stack job portal where recruiters can post jobs and manage applicants, and candidates can browse and apply for jobs.

## Tech Stack

- Frontend: React, Vite, Redux Toolkit, Tailwind CSS, Axios
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, Multer
- Cloud: Cloudinary (for profile/company uploads)

## Screenshots

### Home
![Home](./public/home.png)

### Job Listings
![Job Listings](./public/job_listings.png)

### Job Details
![Job Details](./public/job_details.png)

## Setup

1. Clone the project:
   ```bash
   git clone https://github.com/IdiotGuy1112/careerRise
   cd careerRise
   ```

2. Install dependencies:
   ```bash
   npm install
   cd BackEnd
   npm install
   ```

3. Create `.env` files:

- Root `.env` (frontend):
  ```env
  VITE_API_USER=http://localhost:4000/api/user
  VITE_API_COMPANY=http://localhost:4000/api/company
  VITE_API_JOB=http://localhost:4000/api/job
  VITE_API_APPLICATION=http://localhost:4000/api/application
  ```

- `BackEnd/.env` (backend):
  ```env
  PORT=4000
  MONGO_URI=your_mongodb_uri
  SECRET_KEY=your_secret_key
  FRONTEND_URL=http://localhost:5173
  CLOUD_NAME=your_cloud_name
  API_KEY=your_cloudinary_api_key
  API_SECRET=your_cloudinary_api_secret
  ```

4. Run both apps:
   ```bash
   # Terminal 1 (frontend)
   npm run dev

   # Terminal 2 (backend)
   cd BackEnd
   npm start
   ```

Open `http://localhost:5173`.
