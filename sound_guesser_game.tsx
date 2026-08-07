import React, { useState, useEffect, useRef } from 'react';
import { 
  Volume2, 
  HelpCircle, 
  Award, 
  RotateCcw, 
  Star, 
  Sparkles, 
  Check, 
  Lock, 
  Sparkle,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Grid,
  Maximize,
  VolumeX
} from 'lucide-react';

const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;800;900&display=swap');
  
  .neo-bg {
    font-family: 'Lexend', sans-serif;
    background-color: #f7f4eb;
    background-image: radial-gradient(#000000 1.5px, transparent 1.5px);
    background-size: 24px 24px;
  }

  .neo-border {
    border: 4px solid #000000;
  }

  .neo-shadow {
    box-shadow: 6px 6px 0px 0px #000000;
  }

  .neo-shadow-lg {
    box-shadow: 10px 10px 0px 0px #000000;
  }

  .neo-shadow-sm {
    box-shadow: 3px 3px 0px 0px #000000;
  }

  .neo-button-hover {
    transition: transform 0.1s ease, box-shadow 0.1s ease;
  }

  .neo-button-hover:hover {
    transform: translate(-3px, -3px);
    box-shadow: 9px 9px 0px 0px #000000;
  }

  .neo-button-hover:active {
    transform: translate(3px, 3px);
    box-shadow: 3px 3px 0px 0px #000000;
  }

  .flashcard-3d-wrapper {
    perspective: 1200px;
  }

  .flashcard-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1);
  }

  .flashcard-inner.is-flipped {
    transform: rotateY(180deg);
  }

  .flashcard-face {
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }

  .flashcard-back {
    transform: rotateY(180deg);
  }

  @keyframes gentle-wobble {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }

  .wobble-element {
    animation: gentle-wobble 3s ease-in-out infinite;
  }

  @keyframes sound-wave {
    0%, 100% { height: 10px; }
    50% { height: 36px; }
  }

  .wave-bar {
    animation: sound-wave 0.5s ease-in-out infinite;
  }

  @media (orientation: landscape) and (max-height: 650px) {
    .flashcard-3d-wrapper {
      min-height: calc(100vh - 130px) !important;
    }
  }
`;

class AudioEngine {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playSuccessChime() {
    this.init();
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + index * 0.1);
      gain.gain.setValueAtTime(0, now + index * 0.1);
      gain.gain.linearRampToValueAtTime(0.3, now + index * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.1 + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + index * 0.1);
      osc.stop(now + index * 0.1 + 0.35);
    });
  }
}

const soundSynth = new AudioEngine();

function shuffleArray(arr) {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const soundItemsRaw = [
  { id: 1, name: "Dog", emoji: "🐶", image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80", soundWord: "WOOF WOOF!", category: "🐾 Animal", bgTheme: "bg-[#ffe6e6]", soundFile: "Dog Sound.mp3", sticker: "Puppy Pal" },
  { id: 2, name: "Cat", emoji: "🐱", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80", soundWord: "MEOW MEOW!", category: "🐾 Animal", bgTheme: "bg-[#e6f9ff]", soundFile: "Cat Sound.mp3", sticker: "Kitty Star" },
  { id: 3, name: "Cow", emoji: "🐮", image: "https://images.unsplash.com/photo-1570042707220-43a9b139589d?auto=format&fit=crop&w=800&q=80", soundWord: "MOO MOO!", category: "🐾 Animal", bgTheme: "bg-[#fffbe6]", soundFile: "Cow Sound.mp3", sticker: "Moo Hero" },
  { id: 4, name: "Duck", emoji: "🦆", image: "https://images.unsplash.com/photo-1555852095-64e7428df025?auto=format&fit=crop&w=800&q=80", soundWord: "QUACK QUACK!", category: "🐾 Animal", bgTheme: "bg-[#e6fff2]", soundFile: "Duck Sound.mp3", sticker: "Quack Boss" },
  { id: 5, name: "Frog", emoji: "🐸", image: "https://images.unsplash.com/photo-1559253664-ca249d4608c6?auto=format&fit=crop&w=800&q=80", soundWord: "RIBBIT RIBBIT!", category: "🐾 Animal", bgTheme: "bg-[#f5e6ff]", soundFile: "Frog Sound.mp3", sticker: "Hopper Champ" },
  { id: 6, name: "Bee", emoji: "🐝", image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=800&q=80", soundWord: "BUZZ BUZZ!", category: "🐝 Insect", bgTheme: "bg-[#fff4cc]", soundFile: "Bee Sound.mp3", sticker: "Buzzy Bee" },
  { id: 7, name: "Car Horn", emoji: "🚗", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80", soundWord: "BEEP BEEP!", category: "🚗 Vehicle", bgTheme: "bg-[#ffe6f2]", soundFile: "Car Horn Sound.mp3", sticker: "Speedy Car" },
  { id: 8, name: "Train", emoji: "🚂", image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80", soundWord: "CHOO CHOO!", category: "🚂 Vehicle", bgTheme: "bg-[#e6f2ff]", soundFile: "Train Sound.mp3", sticker: "Choo Choo" },
  { id: 9, name: "Telephone", emoji: "☎️", image: "https://images.unsplash.com/photo-1520923642038-b4259aceecd7?auto=format&fit=crop&w=800&q=80", soundWord: "RING RING!", category: "🏠 Household", bgTheme: "bg-[#f0ffe6]", soundFile: "Telephone Ring Sound.mp3", sticker: "Ring Master" },
  { id: 10, name: "Clock Tick", emoji: "⏰", image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80", soundWord: "TICK TOCK!", category: "🏠 Household", bgTheme: "bg-[#ffebec]", soundFile: "Clock Tick Sound.mp3", sticker: "Time Keeper" }
];

export function App() {
  const [items, setItems] = useState(() => shuffleArray(soundItemsRaw));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [gameState, setGameState] = useState(
    soundItemsRaw.reduce((acc, item) => {
      acc[item.id] = { guessed: false, playing: false };
      return acc;
    }, {})
  );
  
  const [score, setScore] = useState(0);
  const [congratsActive, setCongratsActive] = useState(false);
  const [deckDrawerOpen, setDeckDrawerOpen] = useState(false);
  const [stickerDrawerOpen, setStickerDrawerOpen] = useState(false);
  const [helpSpeakerActive, setHelpSpeakerActive] = useState(false);

  const activeAudioRef = useRef(null);

  const currentItem = items[currentIndex];
  const currentItemState = gameState[currentItem.id];

  // Stop active audio on card switch
  useEffect(() => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current = null;
    }
    setGameState(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(k => { updated[k].playing = false; });
      return updated;
    });
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        triggerSound(currentItem.id, currentItem.soundFile);
      } else if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        if (gameState[currentItem.id].guessed) {
          hideCard(currentItem.id);
        } else {
          revealCard(currentItem.id);
        }
      } else if (e.key === 'ArrowRight' || e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        if (currentIndex < items.length - 1) setCurrentIndex(prev => prev + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setDeckDrawerOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, currentItem, gameState]);

  const triggerSound = (id, soundFile) => {
    if (activeAudioRef.current && gameState[id].playing) {
      activeAudioRef.current.pause();
      activeAudioRef.current = null;
      setGameState(prev => ({ ...prev, [id]: { ...prev[id], playing: false } }));
      return;
    }

    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current = null;
    }

    const audio = new Audio(soundFile);
    audio.volume = 1.0;
    activeAudioRef.current = audio;

    setGameState(prev => ({ ...prev, [id]: { ...prev[id], playing: true } }));

    audio.play().catch(err => {
      console.warn("Audio playback error:", err);
      setGameState(prev => ({ ...prev, [id]: { ...prev[id], playing: false } }));
    });

    audio.onended = () => {
      setGameState(prev => ({ ...prev, [id]: { ...prev[id], playing: false } }));
      activeAudioRef.current = null;
    };
  };

  const revealCard = (id) => {
    if (gameState[id].guessed) return;

    soundSynth.playSuccessChime();
    setGameState(prev => ({ ...prev, [id]: { ...prev[id], guessed: true } }));
    
    const newScore = score + 1;
    setScore(newScore);

    if (newScore === 10) {
      setTimeout(() => setCongratsActive(true), 1000);
    }
  };

  const hideCard = (id) => {
    setGameState(prev => ({ ...prev, [id]: { ...prev[id], guessed: false } }));
    setScore(prev => Math.max(0, prev - 1));
  };

  const readInstructions = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setHelpSpeakerActive(true);

      const utterance = new SpeechSynthesisUtterance(
        `Card ${currentIndex + 1}. Press the big yellow button to hear the sound, tell your class your guess, then tap reveal!`
      );
      utterance.pitch = 1.35;
      utterance.rate = 0.85;

      utterance.onend = () => setHelpSpeakerActive(false);
      utterance.onerror = () => setHelpSpeakerActive(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const restartGame = () => {
    setItems(shuffleArray(soundItemsRaw));
    setGameState(
      soundItemsRaw.reduce((acc, item) => {
        acc[item.id] = { guessed: false, playing: false };
        return acc;
      }, {})
    );
    setScore(0);
    setCurrentIndex(0);
    setCongratsActive(false);
  };

  return (
    <div className="neo-bg min-h-screen pb-12 px-4 md:px-8">
      <style>{customStyles}</style>

      <div className="max-w-6xl mx-auto flex flex-col gap-6 pt-6">
        
        {/* HEADER */}
        <header className="bg-[#fcf800] neo-border neo-shadow p-5 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4 rounded-xl">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-black text-[#00ffcc] text-xs font-black uppercase px-2.5 py-0.5 neo-border">
                PRESENTER MODE 🎤
              </span>
              <span className="bg-[#ff53cd] text-black text-xs font-black uppercase px-2.5 py-0.5 neo-border">
                LARGE SCREEN 📺
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-black uppercase leading-tight">
              What's That Sound?
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={readInstructions}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#ff53cd] text-black font-extrabold px-4 py-2.5 neo-border neo-shadow-sm neo-button-hover ${
                helpSpeakerActive ? 'animate-bounce' : ''
              }`}
            >
              <HelpCircle className="w-5 h-5" />
              <span>READ ALOUD</span>
            </button>

            <button
              onClick={() => setDeckDrawerOpen(true)}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white text-black font-extrabold px-4 py-2.5 neo-border neo-shadow-sm neo-button-hover"
            >
              <Grid className="w-5 h-5" />
              <span>DECK GRID</span>
            </button>

            <button
              onClick={() => setStickerDrawerOpen(true)}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#00ffcc] text-black font-black px-4 py-2.5 neo-border neo-shadow-sm neo-button-hover"
            >
              <Star className="w-5 h-5 fill-black" />
              <span>BADGES ({score}/10)</span>
            </button>
          </div>
        </header>

        {/* PRESENTER FLASHCARD STAGE */}
        <main className="flex flex-col items-center gap-6">
          
          <div className="w-full flashcard-3d-wrapper min-h-[640px] md:min-h-[760px]">
            <div className={`flashcard-inner ${currentItemState.guessed ? 'is-flipped' : ''}`}>
              
              {/* CARD FRONT */}
              <div className={`flashcard-face absolute inset-0 w-full h-full neo-border neo-shadow-lg p-6 md:p-10 rounded-3xl flex flex-col justify-between items-center ${currentItem.bgTheme}`}>
                
                <div className="w-full flex justify-between items-center pb-4 border-b-4 border-dashed border-black">
                  <span className="bg-black text-white text-base md:text-xl font-black px-4 py-2 neo-border">
                    CARD {currentIndex + 1} OF {items.length}
                  </span>
                  <span className="bg-[#fcf800] text-black text-sm md:text-lg font-black px-4 py-2 neo-border uppercase">
                    {currentItem.category}
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-5 my-auto">
                  <div className={`w-52 h-52 md:w-72 md:h-72 rounded-full bg-white neo-border neo-shadow flex items-center justify-center text-8xl md:text-[160px] font-black ${
                    currentItemState.playing ? 'bg-[#00ffcc] animate-pulse' : 'wobble-element'
                  }`}>
                    ?
                  </div>

                  <button
                    onClick={() => triggerSound(currentItem.id, currentItem.soundFile)}
                    className={`w-full max-w-xl py-5 md:py-6 px-8 text-2xl md:text-3xl font-black text-black neo-border neo-shadow neo-button-hover flex items-center justify-center gap-4 uppercase ${
                      currentItemState.playing ? 'bg-[#00ffcc]' : 'bg-[#fcf800]'
                    }`}
                  >
                    {currentItemState.playing ? (
                      <div className="flex items-end gap-1.5 h-8">
                        <div className="w-2 bg-black wave-bar" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 bg-black wave-bar" style={{ animationDelay: '0.3s' }}></div>
                        <div className="w-2 bg-black wave-bar" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    ) : (
                      <Volume2 className="w-8 h-8 md:w-9 md:h-9" />
                    )}
                    <span>{currentItemState.playing ? 'PLAYING...' : 'HEAR SOUND 🔊'}</span>
                  </button>
                </div>

                <button
                  onClick={() => revealCard(currentItem.id)}
                  className="w-full max-w-xl py-5 px-8 text-2xl md:text-3xl font-black text-black bg-[#00ffcc] neo-border neo-shadow neo-button-hover flex items-center justify-center gap-4 uppercase"
                >
                  <Eye className="w-8 h-8 md:w-9 md:h-9 stroke-[3px]" />
                  <span>REVEAL ANSWER 🤫</span>
                </button>

              </div>

              {/* CARD BACK */}
              <div className={`flashcard-face flashcard-back absolute inset-0 w-full h-full neo-border neo-shadow-lg p-6 md:p-10 rounded-3xl flex flex-col justify-between items-center bg-white ${currentItem.bgTheme}`}>
                
                <div className="w-full flex justify-between items-center pb-4 border-b-4 border-dashed border-black">
                  <span className="bg-black text-white text-base md:text-xl font-black px-4 py-2 neo-border">
                    CARD {currentIndex + 1} OF {items.length}
                  </span>
                  <span className="bg-[#00ffcc] text-black text-sm md:text-lg font-black px-4 py-2 neo-border uppercase flex items-center gap-1">
                    <Check className="w-5 h-5 stroke-[3px]" /> REVEALED
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-4 my-auto">
                  <div className="w-52 h-52 md:w-72 md:h-72 rounded-3xl md:rounded-[36px] bg-[#00ffcc] neo-border neo-shadow overflow-hidden flex items-center justify-center animate-bounce">
                    <img src={currentItem.image} alt={currentItem.name} className="w-full h-full object-cover" />
                  </div>

                  <h2 className="text-5xl md:text-7xl font-black text-black uppercase">
                    {currentItem.name}
                  </h2>

                  <span className="bg-black text-[#ff53cd] text-xl md:text-3xl font-black px-8 py-2.5 neo-border tracking-widest uppercase">
                    {currentItem.soundWord}
                  </span>
                </div>

                <div className="flex gap-4 w-full max-w-xl">
                  <button
                    onClick={() => triggerSound(currentItem.id, currentItem.soundFile)}
                    className="flex-1 py-4 px-6 font-black text-black bg-[#fcf800] neo-border neo-shadow neo-button-hover flex items-center justify-center gap-2 text-xl md:text-2xl"
                  >
                    <Volume2 className="w-7 h-7" />
                    <span>HEAR AGAIN 🔊</span>
                  </button>

                  <button
                    onClick={() => hideCard(currentItem.id)}
                    className="py-4 px-6 font-extrabold text-black bg-gray-200 neo-border neo-shadow neo-button-hover text-base"
                  >
                    <span>HIDE BACK</span>
                  </button>
                </div>

              </div>

            </div>
          </div>

          {/* PRESENTER NAVIGATION BAR */}
          <nav className="relative z-10 mt-4 w-full bg-white neo-border neo-shadow p-4 md:p-5 rounded-2xl flex items-center justify-between gap-4">
            <button
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-6 py-3 bg-[#c084fc] text-black font-black text-lg md:text-xl neo-border neo-shadow neo-button-hover disabled:opacity-40 disabled:shadow-none flex items-center gap-2"
            >
              <ChevronLeft className="w-6 h-6 stroke-[3px]" />
              <span>PREV</span>
            </button>

            <div className="flex items-center gap-2 flex-wrap justify-center">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full font-black text-xs md:text-sm neo-border flex items-center justify-center transition-all ${
                    idx === currentIndex 
                      ? 'bg-[#fcf800] scale-125 neo-shadow-sm' 
                      : gameState[item.id].guessed 
                        ? 'bg-[#00ffcc] text-black' 
                        : 'bg-white text-black'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentIndex(prev => Math.min(items.length - 1, prev + 1))}
              className="px-6 py-3 bg-[#ff9900] text-black font-black text-lg md:text-xl neo-border neo-shadow neo-button-hover flex items-center gap-2"
            >
              <span>{currentIndex === items.length - 1 ? 'FINISH 🎉' : 'NEXT'}</span>
              <ChevronRight className="w-6 h-6 stroke-[3px]" />
            </button>
          </nav>

        </main>

        {/* DECK GRID DRAWER MODAL */}
        {deckDrawerOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-[#f7f4eb] neo-border neo-shadow-lg max-w-3xl w-full p-6 rounded-2xl relative max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center pb-4 mb-4 border-b-4 border-black">
                <h2 className="text-2xl font-black text-black uppercase">Select Sound Card</h2>
                <button
                  onClick={() => setDeckDrawerOpen(false)}
                  className="bg-[#ff53cd] text-black font-black w-10 h-10 rounded-full neo-border neo-shadow-sm"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setDeckDrawerOpen(false);
                    }}
                    className={`p-3 neo-border neo-shadow-sm rounded-xl flex flex-col items-center gap-2 ${
                      idx === currentIndex 
                        ? 'bg-[#fcf800] border-4' 
                        : gameState[item.id].guessed 
                          ? 'bg-[#00ffcc]' 
                          : 'bg-white'
                    }`}
                  >
                    <span className="text-xs font-black">CARD #{idx + 1}</span>
                    <span className="text-3xl">{gameState[item.id].guessed ? item.emoji : '❓'}</span>
                    <span className="text-xs font-extrabold">{gameState[item.id].guessed ? item.name : 'Mystery'}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STICKER BOOK MODAL */}
        {stickerDrawerOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-[#f7f4eb] neo-border neo-shadow-lg max-w-3xl w-full p-6 rounded-2xl relative max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center pb-4 mb-4 border-b-4 border-black">
                <h2 className="text-2xl font-black text-black uppercase">Classroom Sticker Book</h2>
                <button
                  onClick={() => setStickerDrawerOpen(false)}
                  className="bg-[#ff53cd] text-black font-black w-10 h-10 rounded-full neo-border neo-shadow-sm"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {items.map((item, idx) => {
                  const isUnlocked = gameState[item.id].guessed;
                  return (
                    <div
                      key={item.id}
                      className={`p-4 neo-border neo-shadow-sm rounded-xl flex flex-col items-center justify-center text-center ${
                        isUnlocked ? item.bgTheme : 'bg-gray-200 opacity-60'
                      }`}
                    >
                      <div className="text-4xl mb-2">{isUnlocked ? item.emoji : <Lock className="w-8 h-8 mx-auto text-gray-400" />}</div>
                      <span className="text-xs font-black uppercase">{isUnlocked ? item.sticker : `Badge ${idx + 1}`}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* VICTORY MODAL */}
        {congratsActive && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-[#00ffcc] neo-border neo-shadow-lg max-w-lg w-full p-8 text-center relative">
              <div className="text-8xl my-4">🏆🎉🎈</div>
              <h2 className="text-4xl font-black text-black uppercase">A PERFECT SCORE!</h2>
              <p className="font-extrabold text-black mt-3 text-lg">
                Fantastic job! You revealed all 10 secret sounds and earned every sticker badge!
              </p>
              <button
                onClick={restartGame}
                className="mt-6 w-full bg-[#fcf800] text-black font-black text-lg py-4 neo-border neo-shadow flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5 stroke-[3px]" />
                RESTART PRESENTATION
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;