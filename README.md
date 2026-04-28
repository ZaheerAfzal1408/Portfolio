# 🚀 Zaheer Afzal - AI Developer Portfolio

A modern, highly responsive, and interactive personal portfolio built with React and Vite. It showcases my professional experience, skills, and projects, while featuring advanced integrations like a custom RAG Chatbot and a backend-less contact form.

## ✨ Key Features
- **🤖 Custom AI Assistant (RAG Chatbot)**: A floating chatbot powered by the **Groq API (Llama 3.1)**. It is grounded strictly on the portfolio's context, ensuring accurate answers about my experience without hallucinating outside information.
- **📧 Serverless Contact Form**: Integrated with **Web3Forms**, allowing visitors to send messages directly to my Gmail inbox without requiring a backend server.
- **📱 Fully Responsive Design**: Built with pure CSS, ensuring a seamless and beautiful experience across all devices (Desktop, Tablet, Mobile).
- **⚡ Fast Performance**: Powered by Vite for lightning-fast HMR and optimized production builds.

## 🛠️ Technologies Used
- **Frontend**: React 19, Vite
- **Styling**: Vanilla CSS, CSS Variables
- **Icons**: Lucide React
- **APIs**: 
  - Groq API (Chatbot LLM)
  - Web3Forms (Email handling)

## 🚀 Getting Started

To run this project locally, follow these steps:

### Prerequisites
- Node.js (v18 or higher recommended)
- A Groq API Key (for the chatbot)
- A Web3Forms Access Key (for the contact form)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/ZaheerAfzal1408/Portfolio.git
   cd Portfolio
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up Environment Variables:
   Rename `.env.template` to `.env` and add your API keys:
   ```env
   VITE_GROQ_API_KEY=your_groq_api_key_here
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   *The application will run on http://localhost:5173.*

## 🌐 Deployment
This project is optimized for deployment on platforms like **Vercel** or **Netlify**. Simply import the repository, configure the environment variables (`VITE_GROQ_API_KEY` and `VITE_WEB3FORMS_ACCESS_KEY`) in your deployment dashboard, and deploy.

## 📄 License
This project is open-source and available under the MIT License.
