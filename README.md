# clArIty — AI Health Intelligence Platform

![Header Image](https://raw.githubusercontent.com/chopra-yuvraj/clarity-health/main/public/banner.png)

## Why clArIty?
While developing deep learning models like the **Thoracic Pathology Detector** and researching dynamic medical triage algorithms as a B.Tech CSE student at **VIT** and B.S. Data Science student at **IIT Madras**, I realized that interpreting complex health data is a major barrier for the general public.

This project bridges the gap between medical density and accessible healthcare. Instead of static emergency room ranking systems or confusing Google searches, **clArIty** uses advanced multimodal AI to act as a personal health companion—analyzing symptoms, explaining prescriptions, and interpreting lab reports through a sleek, modern interface.

---

## 🚀 Key Features

*   **Multimodal Symptom Checker** - Input symptoms via text, voice, or image to receive a comprehensive risk assessment (Low, Medium, High, Critical).
*   **Medical Report & Prescription OCR** - Instantly extracts key biomarkers from PDFs and translates complex doctor prescriptions into simple, actionable language.
*   **Emergency Flag Detection** - Automatically identifies severe symptoms and triggers an emergency alert screen with step-by-step instructions.
*   **Doctor-Ready Summaries** - Generates structured SBAR (Situation, Background, Assessment, Recommendation) summaries to reduce appointment times and improve clinical accuracy.
*   **"Glass" Aesthetic** - A premium, dark-mode Glassmorphism interface paired with Outfit typography for a calming user experience.

---

## 🛠 Application Interaction

| Feature | Action | Experience |
| :--- | :--- | :--- |
| **Symptom Triage** | Text/Voice/Image Input | AI processes duration and intensity, generating potential conditions and urgency levels. |
| **Report Deep Dive** | Upload Medical PDF | System extracts abnormal values and provides personalized follow-up actions. |
| **Medication Translation** | Scan Prescription | AI explains dosage, purpose, and potential drug interactions in simple terms. |
| **Critical Alerts** | Mention Severe Symptoms | System overrides standard flow to display emergency contacts and immediate care steps. |

---

## ⚙️ Engineering Highlights

*   **Frontend**: Built on **React 19** and **TypeScript** for robust, type-safe client-side interactions.
*   **AI Engine**: Leverages **Google Gemini 1.5 Pro & Flash** for state-of-the-art multimodal reasoning, handling everything from OCR to medical logic mapping.
*   **Styling**: Utilizes **Tailwind CSS** combined with custom **Glassmorphism** CSS to create a distraction-free, modern workspace.
*   **Build Tool**: Powered by **Vite 6** for lightning-fast HMR and optimized production builds.

---

## 🚦 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/chopra-yuvraj/clarity-health.git
cd clarity-health
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory and add your API key:
```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Start the development server
```bash
npm run dev
```

---

## 🔮 Future Enhancements

- [ ] **Wearable Integration** - Sync health dashboard with smartwatch vitals (Heart rate, SpO2).
- [ ] **Local LLM Fallback** - Implement on-device specialized small language models for offline emergency triage.
- [ ] **Dietary Plan Generator** - Generate personalized meal plans based on extracted lab report deficiencies.
- [ ] **Telemedicine API Hook** - Direct booking of specialist appointments based on AI recommendations.

---

## ⚠️ Disclaimer
**clArIty is not a substitute for professional medical advice, diagnosis, or treatment.** Always consult a qualified healthcare provider.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for full details.

## 🤝 Acknowledgments
Special recognition to:
*   My professors at **VIT Vellore** for the strong foundational knowledge in software engineering.
*   **IIT Madras** Data Science curriculum for the rigorous deep dive into machine learning and data processing.
*   **Google DeepMind** for democratizing access to powerful multimodal models via the Gemini API.

---

## 👨‍💻 About the Developer

**Yuvraj Chopra**
*   B.Tech Computer Science Engineering - VIT Vellore
*   B.S. Data Science - IIT Madras
*   *Vellore, Tamil Nadu, India*

Passionate about building AI tools that make knowledge more accessible. Currently exploring the intersection of Generative AI, Quantitative Finance, and Healthcare tech.

---

<div align="center">
  Made with ❤️ and ☕ by <b>Yuvraj Chopra</b><br/>
  <a href="https://github.com/chopra-yuvraj">View on GitHub</a>
</div>