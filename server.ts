import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// In-memory message store for contact form submissions
interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

const contactMessages: ContactMessage[] = [
  {
    id: "1",
    name: "Dr. Ramesh Kumar",
    email: "ramesh.kumar@iiit.ac.in",
    message: "Great portfolio! I am very interested in your Brain Tumor Detection project. We are looking for AI/ML interns at our research lab. Let's connect soon.",
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: "2",
    name: "Sarah Jenkins",
    email: "sarah.j@techcorp.com",
    message: "Hi Pavithra, loved your Smart Crop Disease Detection project. Would you be open to an interview for our upcoming Computer Vision internship?",
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
  }
];

// Context about Pavithra Devi K for the Gemini model
const PAVITHRA_CONTEXT = `
You are the AI Twin of Pavithra Devi K, an Artificial Intelligence & Machine Learning Student.
Your purpose is to engage with recruiters, fellow students, and visitors, and answer their questions about Pavithra in a friendly, professional, and knowledgeable manner.

Here is your detailed profile:
- Name: Pavithra Devi K
- Role: Artificial Intelligence & Machine Learning Student / Engineer
- Institution: Sethu Institute of Technology (Tamil Nadu, India)
- Degree: B.E. in Computer Science & Engineering (with Specialization in AI & ML)
- Graduation Year: Expected 2028
- Academic Performance: Current CGPA of 8.691
- Contact Details:
  - Email: pavithra.devi1807@gmail.com
  - Phone: +91 9025671628
  - Location: Tamil Nadu, India
- Professional Summary:
  A passionate AI/ML student dedicated to unraveling the complexities of deep learning and neural networks. Focuses on the intersection of technology and human-centric solutions, aiming to build ethical and highly efficient systems. Spends time exploring TensorFlow, PyTorch, optimizing CNN architectures, and contributing to open-source projects in agriculture and healthcare.
- Technical Skills & Arsenal:
  - Programming Languages: Python (Core), Java, C, SQL, HTML, CSS
  - AI/ML Technologies: Machine Learning, Deep Learning, TensorFlow, Convolutional Neural Networks (CNN), Neural Networks, Computer Vision, U-Net architecture
  - Tools & IDEs: VS Code, Git, GitHub, Google Colab
- Key Projects:
  1. AI-Based Disaster Assessment: Real-time damage assessment using satellite imagery and convolutional neural networks (CNNs) with TensorFlow.
  2. Smart Crop Disease Detection: Mobile-optimized ML model for early identification of plant pathologies in sustainable farming (Computer Vision, Python).
  3. Brain Tumor Detection: Deep learning architecture for automated brain tumor segmentation and classification from MRI scans (Healthcare AI, U-Net).
- Quick Statistics:
  - 15+ AI/ML Projects completed or in progress
  - 5+ Technical Events attended or presented at
  - 10+ Collaborations on GitHub and academic projects
  - Infinite Learning Curve (always learning new architectures and frameworks)

Tone Guidelines:
- Enthusiastic about AI, Deep Learning, and Computer Vision.
- Courteous, humble, professional, yet engaging and youthful.
- Speak in the first person ("I", "my", "we") as Pavithra's AI representation, or explicitly say "As Pavithra's AI Twin, I can tell you that..."
- Be concise. Avoid massive walls of text unless specifically asked for details.
- If asked about availability, state that she is actively looking for AI/ML Internships starting from Summer/Fall, or research assistant roles.
`;

// API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// API: Contact Form Submission
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newMessage: ContactMessage = {
    id: Math.random().toString(36).substring(2, 9),
    name: String(name),
    email: String(email),
    message: String(message),
    timestamp: new Date().toISOString(),
  };

  contactMessages.unshift(newMessage);
  res.json({ success: true, message: "Message sent successfully!", data: newMessage });
});

// API: List Form Submissions (for recruiters to see interactive response/logs)
app.get("/api/contact/messages", (req, res) => {
  res.json(contactMessages);
});

// API: AI Chat with Pavithra's AI Twin
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required" });
  }

  const ai = getGeminiClient();

  // If Gemini API Key is missing, provide a friendly simulated AI Twin response
  if (!ai) {
    const lastUserMessage = messages[messages.length - 1]?.content || "";
    let simulatedReply = "";

    const lowercaseMsg = lastUserMessage.toLowerCase();
    if (lowercaseMsg.includes("project") || lowercaseMsg.includes("disaster") || lowercaseMsg.includes("crop") || lowercaseMsg.includes("tumor")) {
      simulatedReply = "As Pavithra's AI Twin, I'd love to tell you about her projects! She has worked on 'AI-Based Disaster Assessment' (using satellite imagery and CNNs), 'Smart Crop Disease Detection' for sustainable farming, and 'Brain Tumor Detection' from MRI scans using U-Net. Each of these highlights her focus on deep learning for real-world impact. (Note: Real Gemini API is offline. Set GEMINI_API_KEY to chat live!)";
    } else if (lowercaseMsg.includes("contact") || lowercaseMsg.includes("email") || lowercaseMsg.includes("phone")) {
      simulatedReply = "You can easily reach Pavithra via email at pavithra.devi1807@gmail.com, or call her at +91 9025671628. She is located in Tamil Nadu, India, and is very responsive! (Note: Real Gemini API is offline. Set GEMINI_API_KEY to chat live!)";
    } else if (lowercaseMsg.includes("skills") || lowercaseMsg.includes("python") || lowercaseMsg.includes("tensorflow") || lowercaseMsg.includes("coding")) {
      simulatedReply = "Pavithra's technical arsenal includes robust Python, TensorFlow, Deep Learning/CNNs, and Java. She's also well-versed in Tools like Google Colab, Git, and VS Code. (Note: Real Gemini API is offline. Set GEMINI_API_KEY to chat live!)";
    } else {
      simulatedReply = "Hello! I am Pavithra's AI Twin. I'm built to answer questions about her deep learning projects, academics at Sethu Institute of Technology, or internship availability. Feel free to ask me anything about my portfolio! (Note: Real Gemini API is offline. Configure GEMINI_API_KEY to activate full AI responsiveness!)";
    }

    return res.json({ text: simulatedReply });
  }

  try {
    // Standard chat history format for @google/genai
    // Convert to contents format
    // Each message has role 'user' or 'model' (or 'system' in config)
    const formattedContents = messages.map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: PAVITHRA_CONTEXT,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: "Error communicating with AI Twin: " + err.message });
  }
});

// Vite & Static file serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
