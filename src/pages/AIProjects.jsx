import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import "../CSS/AIProjects.css";

// Images 
// 🖼 Local Images
import ChatGPTImg from "../assets/Images/Chatgpt.png";
import GeminiImg from "../assets/Images/Gemini.png";
import MidJourneyImg from "../assets/Images/Midjourney.jfif";
import RunwayMLImg from "../assets/Images/RunML.png";
import SynthesiaImg from "../assets/Images/synthesia.png";
import CopyAIImg from "../assets/Images/Copyai.jfif";
import JasperAIImg from "../assets/Images/JasperAi.png"; // corrected
import WritesonicImg from "../assets/Images/Whitesonic.jpg";
import MurfAIImg from "../assets/Images/MurfAi.jpg";
import SoundrawImg from "../assets/Images/Soundraw.png";
import ElicitImg from "../assets/Images/Elicit.png";
import ConsensusImg from "../assets/Images/Consensus.jpg";
import ExplainPaperImg from "../assets/Images/ExplainPaper.jpg";


// ✅ Categorized AI Tools Data
const categories = {
  "Chatbots & Conversational AI": [
    { name: "ChatGPT", url: "https://chat.openai.com", desc: "Conversational AI by OpenAI", image: ChatGPTImg },
    { name: "Claude AI", url: "https://claude.ai", desc: "AI assistant by Anthropic", image: "https://claude.ai/favicon.ico" },
    { name: "Gemini (Google)", url: "https://gemini.google.com", desc: "Google's AI Chatbot", image: GeminiImg },
    { name: "Perplexity AI", url: "https://www.perplexity.ai", desc: "AI-powered search engine", image: "https://www.perplexity.ai/favicon.ico" },
    { name: "Character.AI", url: "https://character.ai", desc: "Chat with AI characters", image: "https://character.ai/favicon.ico" },
  ],
  "AI Art & Images": [
    { name: "MidJourney", url: "https://www.midjourney.com", desc: "AI Art Generator", image: MidJourneyImg },
    { name: "Stable Diffusion", url: "https://stability.ai", desc: "Open-source image generation", image: "https://stability.ai/favicon.ico" },
    { name: "Leonardo AI", url: "https://leonardo.ai", desc: "AI art & game assets", image: "https://leonardo.ai/favicon.ico" },
    { name: "Canva AI", url: "https://www.canva.com/ai-image-generator", desc: "AI design & images", image: "https://www.canva.com/favicon.ico" },
  ],
  "AI Video": [
    { name: "Runway ML", url: "https://runwayml.com", desc: "AI video and image editing", image: RunwayMLImg },
    { name: "Pika Labs", url: "https://pika.art", desc: "AI video creation platform", image: "https://pika.art/favicon.ico" },
    { name: "Synthesia", url: "https://www.synthesia.io", desc: "AI video avatars", image: SynthesiaImg },
  ],
  "AI Writing": [
    { name: "Copy.ai", url: "https://copy.ai", desc: "AI writing assistant", image: CopyAIImg },
    { name: "Jasper AI", url: "https://www.jasper.ai", desc: "AI content creation tool", image: JasperAIImg },
    { name: "Writesonic", url: "https://writesonic.com", desc: "AI writing & SEO tool", image: WritesonicImg },
    { name: "Quillbot", url: "https://quillbot.com", desc: "AI paraphrasing tool", image: "https://quillbot.com/favicon.ico" },
  ],
  "Productivity AI": [
    { name: "Notion AI", url: "https://www.notion.so/product/ai", desc: "AI workspace assistant", image: "https://www.notion.so/images/favicon.ico" },
    { name: "Tome AI", url: "https://tome.app", desc: "AI presentations", image: "https://tome.app/favicon.ico" },
    { name: "Otter.ai", url: "https://otter.ai", desc: "AI meeting transcriptions", image: "https://otter.ai/favicon.ico" },
  ],
  "AI Voice & Music": [
    { name: "Murf AI", url: "https://murf.ai", desc: "AI voice generator", image: MurfAIImg },
    { name: "ElevenLabs", url: "https://elevenlabs.io", desc: "AI text-to-speech", image: "https://elevenlabs.io/favicon.ico" },
    { name: "Soundraw", url: "https://soundraw.io", desc: "AI music generator", image: SoundrawImg },
  ],
  "AI Coding": [
    { name: "GitHub Copilot", url: "https://github.com/features/copilot", desc: "AI coding assistant", image: "https://github.githubassets.com/favicons/favicon.svg" },
    { name: "Tabnine", url: "https://www.tabnine.com", desc: "AI code completion", image: "https://www.tabnine.com/favicon.ico" },
    { name: "Codeium", url: "https://codeium.com", desc: "Free AI coding tool", image: "https://codeium.com/favicon.ico" },
  ],
  "AI Research": [
    { name: "Elicit", url: "https://elicit.org", desc: "AI for research papers", image: ElicitImg },
    { name: "Consensus", url: "https://consensus.app", desc: "AI research assistant", image: ConsensusImg },
    { name: "ExplainPaper", url: "https://explainpaper.com", desc: "AI that explains research papers", image: ExplainPaperImg },
  ],
};

const AIProjects = () => {
  const [openCategory, setOpenCategory] = useState("Chatbots & Conversational AI");

  return (
    <div className="aiprojects-container">
      {/* 🌟 Heading Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="heading-section"
      >
        <h1 className="aiprojects-title">🚀 Discover the World of AI Innovation</h1>
        <p className="aiprojects-subtitle">
          Explore the <span>latest platforms, tools, and technologies</span> shaping the future of Artificial Intelligence.
        </p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="aiprojects-tagline"
        >
          ✨ From Chatbots to AI Art, Coding Assistants, and More.
        </motion.p>
      </motion.div>

      {/* Category Tabs */}
      <div className="category-tabs">
        {Object.keys(categories).map((category) => (
          <button
            key={category}
            onClick={() => setOpenCategory(category)}
            className={`tab-btn ${openCategory === category ? "active" : ""}`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Collapsible Content with Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={openCategory}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6 }}
          className="cards-grid"
        >
          {categories[openCategory].map((tool, index) => (
            <motion.a
              key={index}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="card"
            >
              <div className="card-img-wrapper">
                <img src={tool.image} alt={tool.name} className="card-img" />
              </div>
              <div className="card-body">
                <h2 className="card-title">{tool.name}</h2>
                <p className="card-desc">{tool.desc}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Back Button */}
      <div className="back-btn-wrapper">
        <Link to="/" className="back-btn">
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
};

export default AIProjects;
