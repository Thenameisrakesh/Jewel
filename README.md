# Jewel Products - Netlify Deployment Guide

This project is configured for a **Monorepo Deployment** on Netlify.

## Project Structure
- **/frontend**: React + Vite + Tailwind (The user interface)
- **/backend**: Contains the `products.db` (SQLite database)
- **/netlify/functions**: Contains the serverless API that connects to the database

## How it works
1. **Frontend**: Built using Vite and deployed as a static site.
2. **Backend**: The Express server has been converted into a **Netlify Function** (`/api`).
3. **Database**: The `products.db` file is bundled with the function for read-only access to your jewel collection.

## Deployment Steps
1. Push this code to your GitHub repository.
2. Connect your repository to **Netlify**.
3. Netlify will automatically detect the `netlify.toml` and start the build.
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
   - **Functions Directory**: `netlify/functions`

## Local Development
To run the project locally:
1. **Backend**: 
   ```bash
   cd backend
   npm install
   node server.js
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

The frontend is configured to automatically switch between `localhost:5000` (development) and `/api` (production).
