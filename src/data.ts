import { Project, SkillGroup } from "./types";

export const PERSONAL_INFO = {
  name: "Pavithra Devi K",
  role: "Artificial Intelligence & Machine Learning Student",
  tagline: "Building intelligent, ethical systems with deep learning & computer vision.",
  bioShort: "I am a passionate AI/ML student dedicated to unraveling the complexities of deep learning and neural networks. My focus lies at the intersection of technology and human-centric solutions, aiming to build systems that are as ethical as they are efficient.",
  bioLong: "Currently pursuing my Bachelor's degree, I spend my time exploring TensorFlow frameworks, optimizing CNN architectures, and contributing to open-source projects that tackle real-world challenges in agriculture and healthcare. I believe AI should be a force for good, resolving systemic bottlenecks in vital domains.",
  email: "pavithra.devi1807@gmail.com",
  phone: "+91 9025671628",
  location: "Tamil Nadu, India",
  college: "Sethu Institute of Technology",
  degree: "B.E. in CS & Engineering (AI & ML)",
  expectedGraduation: "Expected 2028",
  cgpa: "8.691",
  photo: "/assets/aistudio/image_2ce7b696.png",
  resumeUrl: "#",
};

export const PROJECTS: Project[] = [
  {
    id: "disaster-assessment",
    title: "AI-Based Disaster Assessment",
    description: "Real-time damage assessment using satellite imagery and convolutional neural networks.",
    fullDetails: "This project implements a computer vision pipeline that processes post-disaster satellite imagery to automatically segment and classify structural damage. Built using TensorFlow and specialized U-Net models, it assists first responders by mapping destroyed or heavily damaged buildings within minutes of image ingestion. Highlights include transfer learning using ResNet backbones and optimization for low-latency server execution.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJ9bSvefGZ8MOPyBk_EwqpxTFORq0Ixnziz2FT7_5wRCeZl0U6NLOgnxHh2fB__qLKbYpjzgZfjhUBFfD2E3NYymACfSkxrtb6hPgYUiIy1SYQ9OAKa7IDuG6rdQ-GBl9TisLwvKMUAvBjKO1lymb2-jS666kiiAl61N9UJJ-JOd3RK0cgV1-ZcKhci-bG1iwHeLZOJ5RiAfRICVmHhhJUg1N3qd35_gyioeZqav09FUXlDaYv8O6Ss78aGQa6wSYwWr_yhrIkSjBv",
    tags: ["CNN", "TENSORFLOW", "COMPUTER VISION"],
    cnnModel: true,
    prototypeUrl: "https://github.com/pavithradevik/disaster-ai-demo",
    githubUrl: "https://github.com/pavithradevik/disaster-ai",
  },
  {
    id: "crop-disease",
    title: "Smart Crop Disease Detection",
    description: "Mobile-optimized ML model for early identification of plant pathologies in sustainable farming.",
    fullDetails: "Developed a lightweight convolutional neural network (MobileNetV3 backbone) to identify 15+ crop diseases from leaf images. The model is fully quantized for deployment on edge devices and low-end mobile phones. An accompanying Flutter companion app enables offline inference for farmers with limited connectivity, supporting sustainable agricultural practices by detecting diseases before they cause widespread crop loss.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDV4kw2u3STlO2KwgbrdeRlGgABrWyy0uT1W8Vq5Pf9cecGlHbI51-eQGx5ZaKks_iZnzk3-CBgdtHI5EBGuqfcTIdr6r6rM5rUKIpfmnEk5nsmAX0qr7amw-dOmgZBhVfhSBrMjV-9sDlNUWJDb-dw-aFw-Yxk4r98p96EcFMx2I4sgracBIazVilAXoGrrvw5_2aR2RtJnd_wua3GNSOETCQfJIzAvkoIkKXabxjgnAeDV0v5IQ1KWhvtO4FfNDOi9EgRtISDyvrM",
    tags: ["COMPUTER VISION", "PYTHON", "MOBILENET"],
    cnnModel: true,
    prototypeUrl: "https://github.com/pavithradevik/crop-disease-demo",
    githubUrl: "https://github.com/pavithradevik/crop-disease",
  },
  {
    id: "tumor-detection",
    title: "Brain Tumor Detection",
    description: "Deep learning architecture for automated brain tumor segmentation and classification from MRI.",
    fullDetails: "A multi-modal MRI segmentation network using a modified 3D U-Net architecture. Trained on the BraTS dataset, the model achieves high Dice scores in isolating necrotic cores, edema, and enhancing tumor regions. Features an explainable AI layer using Grad-CAM visualization to show radiologists exactly which areas of the scan triggered the model's classification, building clinical trust.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPG9w6H2vy-qH_kpmwt4CDpAwNRit00RUIPM-RrJi9AIpuV1ceXNB8d7iS-sSqDbUQ-XNTIgAAM-BQ41ftr98uFVNS07if0qCDwI69U4LHKqjiGPEFI15PjhWXS6B4SRAWpAqcA1Np9hpjOuYNopAzNDTYBtZhIb8w17MkukRDplCGOBKKLDaGwbVB-gyO1UJTMgqbBSGx6xU7iooPuyxDAvSD8q1AikbgzkD3NfqhR78T9ZLyxDwEdZcFpm0XFL2zqvdqkZQtno6_",
    tags: ["HEALTHCARE AI", "UNET", "DEEP LEARNING"],
    cnnModel: false,
    prototypeUrl: "https://github.com/pavithradevik/brain-tumor-demo",
    githubUrl: "https://github.com/pavithradevik/brain-tumor-segmentation",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    name: "Programming",
    iconName: "Code",
    skills: ["Python", "Java", "C", "SQL", "HTML", "CSS"],
  },
  {
    id: "aiml",
    name: "AI/ML",
    iconName: "Cpu",
    skills: ["Machine Learning", "Deep Learning", "TensorFlow", "CNN", "Neural Networks"],
  },
  {
    id: "tools",
    name: "Tools",
    iconName: "Wrench",
    skills: ["VS Code", "Git", "GitHub", "Google Colab"],
  },
];

export const EDUCATION = {
  institution: "Sethu Institute of Technology",
  degree: "B.E. in CS & Engineering (AI & ML)",
  expected: "Expected 2028",
  cgpa: "8.691",
  cgpaLabel: "Current CGPA",
};

export const QUICK_STATS = [
  { value: "15+", label: "AI/ML Projects" },
  { value: "05+", label: "Technical Events" },
  { value: "10+", label: "Collaborations" },
  { value: "∞", label: "Learning Curve" },
];
