import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCloud, FaCode, FaProjectDiagram, FaRobot, FaGithub, FaCertificate } from 'react-icons/fa';

export default function PortfolioIntro() {
  const [startClicked, setStartClicked] = useState(false);
  const [showCards, setShowCards] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);

  const cards = [
    { title: 'Clouds', icon: <FaCloud className="text-sky-500 text-6xl mb-4" />, desc: 'Information about Clouds' },
    { title: 'Skills', icon: <FaCode className="text-indigo-500 text-6xl mb-4" />, desc: 'Details about Skills' },
    { title: 'Projects', icon: <FaProjectDiagram className="text-green-500 text-6xl mb-4" />, desc: 'Showcase of Projects' },
    { title: 'AI', icon: <FaRobot className="text-purple-500 text-6xl mb-4" />, desc: 'AI-related info' },
    { title: 'Github', icon: <FaGithub className="text-black text-6xl mb-4" />, desc: 'GitHub repositories' },
    { title: 'Certificates', icon: <FaCertificate className="text-yellow-500 text-6xl mb-4" />, desc: 'Certifications list' }
  ];

  const handleBack = () => {
    setSelectedPage(null);
    setExpandedCard(null);
    setShowCards(true);
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gradient-to-b from-sky-300 to-sky-600 flex flex-col items-center justify-center text-center">
      <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/5/5f/Salesforce.com_logo.svg')] bg-center bg-no-repeat bg-contain opacity-10 pointer-events-none"></div>

      {!showCards && !selectedPage && (
        <>
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="text-5xl font-extrabold text-white drop-shadow-lg mb-2">Abishek S B</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5 }} className="text-lg text-white mb-6">Let's start our journey! Please click on Start — I'll take you to the next step.</motion.p>
          <AnimatePresence>
            {!startClicked && (
              <motion.button initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ rotate: 360 }} exit={{ opacity: 0, scale: 10 }} transition={{ duration: 1 }} onClick={() => setStartClicked(true)} className="px-10 py-6 bg-yellow-400 text-2xl font-bold rounded-full shadow-lg border-4 border-yellow-600 hover:shadow-2xl">START</motion.button>
            )}
          </AnimatePresence>
          {startClicked && (
            <motion.div initial={{ scale: 1, opacity: 1 }} animate={{ scale: 20, opacity: 0 }} transition={{ duration: 2 }} className="absolute inset-0 bg-gradient-to-b from-purple-900 to-black" onAnimationComplete={() => setShowCards(true)} />
          )}
        </>
      )}

      {showCards && !selectedPage && (
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
          {cards.map((card, idx) => (
            <motion.div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl cursor-pointer flex flex-col items-center" whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }} onClick={() => { setSelectedPage(card); setShowCards(false); }}>
              {card.icon}
              <h2 className="text-xl font-bold mb-2">{card.title}</h2>
            </motion.div>
          ))}
        </motion.div>
      )}

      {selectedPage && !expandedCard && (
        <div className="flex flex-col items-center p-6">
          <div className="flex items-center gap-6 mb-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/76/Salesforce.com_logo.svg" alt="Salesforce Avatar" className="w-24 h-24 rounded-full bg-white p-2" />
            <h1 className="text-3xl font-bold text-white">{selectedPage.title}</h1>
          </div>
          {[1, 2, 3].map((i) => (
            <motion.div key={i} className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg mb-6 cursor-pointer" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} onClick={() => setExpandedCard({ ...selectedPage, index: i })}>
              <div className="flex gap-4 items-center">
                {selectedPage.icon}
                <div>
                  <h2 className="text-xl font-bold">{selectedPage.title} {i}</h2>
                  <p>{selectedPage.desc} - More info {i}</p>
                </div>
              </div>
            </motion.div>
          ))}
          <button onClick={handleBack} className="mt-6 px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg shadow hover:bg-yellow-500">Back</button>
        </div>
      )}

      {expandedCard && (
        <motion.div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <motion.div className="bg-white rounded-xl shadow-2xl p-8 flex gap-6 max-w-4xl w-full items-center" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/76/Salesforce.com_logo.svg" alt="Avatar" className="w-32 h-32 rounded-full bg-white p-2" />
            <div>
              <h2 className="text-2xl font-bold mb-4">{expandedCard.title} {expandedCard.index}</h2>
              <p>{expandedCard.desc} - Detailed view content for card {expandedCard.index}.</p>
            </div>
          </motion.div>
          <button onClick={() => setExpandedCard(null)} className="absolute top-6 right-6 text-white text-2xl">✕</button>
        </motion.div>
      )}
    </div>
  );
}
