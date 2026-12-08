import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import MainBox from "../../components/MainBox";
import About from "./About";
import Skills from "./Skills";
import Service from "./Service";
import Process from "./Process";
import Works from "./Works";
import Blog from "./Blog";
import FAQ from "./FAQ";
import Contact from "./Contact";
import ChatbotButton from "../../components/ChatbotButton";
import AIChatInterface from "../../components/AIChatInterface";

const Home = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main>
        <MainBox />
        <About />
        <Skills />
        <Service />
        <Process />
        <Works />
        <Blog />
        <FAQ />
        <Contact />
      </main>
      <Footer />

      <ChatbotButton onToggleChat={toggleChat} isOpen={isChatOpen} />
      {isChatOpen && <AIChatInterface onClose={toggleChat} />}
    </div>
  );
};

export default Home;
