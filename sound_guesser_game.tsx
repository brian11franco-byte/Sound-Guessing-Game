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
  EyeOff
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

  @keyframes gentle-wobble {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }

  .wobble-element {
    animation: gentle-wobble 3s ease-in-out infinite;
  }

  @keyframes sound-wave {
    0%, 100% { height: 10px; }
    50% { height: 40px; }
  }

  .wave-bar {
    animation: sound-wave 0.5s ease-in-out infinite;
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

  // --- 1. DOG BARK ---
  playDog() {
    this.init();
    const now = this.ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const start = now + i * 0.35;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, start);
      osc.frequency.exponentialRampToValueAtTime(70, start + 0.15);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(350, start);
      filter.Q.value = 2.5;

      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.6, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, start + 0.16);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(start);
      osc.stop(start + 0.18);
    }
  }

  // --- 2. CAT MEOW ---
  playCat() {
    this.init();
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(320, now);
    osc1.frequency.quadraticRampToValueAtTime(620, now + 0.3);
    osc1.frequency.exponentialRampToValueAtTime(380, now + 0.75);

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(640, now);
    osc2.frequency.quadraticRampToValueAtTime(1240, now + 0.3);
    osc2.frequency.exponentialRampToValueAtTime(760, now + 0.75);

    filter.type = 'peaking';
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.linearRampToValueAtTime(1700, now + 0.3);
    filter.frequency.linearRampToValueAtTime(900, now + 0.75);
    filter.Q.value = 5;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.75);

    const mixGain = this.ctx.createGain();
    mixGain.gain.value = 0.3;

    osc1.connect(filter);
    osc2.connect(mixGain);
    mixGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.8);
    osc2.stop(now + 0.8);
  }

  // --- 3. COW MOO ---
  playCow() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.linearRampToValueAtTime(90, now + 0.4);
    osc.frequency.linearRampToValueAtTime(98, now + 0.8);
    osc.frequency.linearRampToValueAtTime(80, now + 1.4);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, now);
    filter.frequency.linearRampToValueAtTime(160, now + 1.4);
    filter.Q.value = 5;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.45, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 1.4);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.5);
  }

  // --- 4. DUCK QUACK ---
  playDuck() {
    this.init();
    const now = this.ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const start = now + i * 0.38;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(170, start);
      osc.frequency.linearRampToValueAtTime(160, start + 0.22);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(850, start);
      filter.frequency.linearRampToValueAtTime(550, start + 0.18);
      filter.Q.value = 6;

      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.4, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.01, start + 0.22);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(start);
      osc.stop(start + 0.23);
    }
  }

  // --- 5. FROG RIBBIT ---
  playFrog() {
    this.init();
    const now = this.ctx.currentTime;
    for (let j = 0; j < 2; j++) {
      const phraseStart = now + j * 0.45;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(90, phraseStart);
      osc.frequency.linearRampToValueAtTime(130, phraseStart + 0.2);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(400, phraseStart);
      filter.Q.value = 9;

      gain.gain.setValueAtTime(0, phraseStart);
      const pulses = 7;
      for (let i = 0; i < pulses; i++) {
        const t = phraseStart + (i / pulses) * 0.22;
        gain.gain.setValueAtTime(0.45, t);
        gain.gain.setValueAtTime(0, t + 0.012);
      }

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(phraseStart);
      osc.stop(phraseStart + 0.25);
    }
  }

  // --- 6. BEE BUZZ ---
  playBee() {
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const pMod = this.ctx.createOscillator();
    const pModGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(155, now);

    pMod.frequency.value = 38;
    pModGain.gain.value = 28;

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(450, now);
    filter.Q.value = 1.8;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.4, now + 0.1);
    gain.gain.linearRampToValueAtTime(0.4, now + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 1.1);

    pMod.connect(pModGain);
    pModGain.connect(osc.frequency);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    pMod.start(now);
    osc.start(now);
    pMod.stop(now + 1.1);
    osc.stop(now + 1.1);
  }

  // --- 7. CAR HORN ---
  playCarHorn() {
    this.init();
    const now = this.ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const start = now + i * 0.32;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.value = 390;

      osc2.type = 'sawtooth';
      osc2.frequency.value = 430;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1100;

      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.35, start + 0.02);
      gain.gain.setValueAtTime(0.35, start + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.01, start + 0.18);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + 0.2);
      osc2.stop(start + 0.2);
    }
  }

  // --- 8. TRAIN WHISTLE ---
  playTrain() {
    this.init();
    const now = this.ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99]; 
    const gain = this.ctx.createGain();

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.15);
    gain.gain.setValueAtTime(0.28, now + 0.75);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 1.1);

    freqs.forEach(f => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.linearRampToValueAtTime(f + 8, now + 0.15);
      
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 7.5;
      lfoGain.gain.value = 4.5;
      
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      osc.connect(gain);
      
      lfo.start(now);
      osc.start(now);
      lfo.stop(now + 1.1);
      osc.stop(now + 1.1);
    });

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1700;

    gain.connect(filter);
    filter.connect(this.ctx.destination);
  }

  // --- 9. CLOCK TICK ---
  playClock() {
    this.init();
    const now = this.ctx.currentTime;
    for (let i = 0; i < 4; i++) {
      const start = now + i * 0.45;
      const isTock = i % 2 !== 0;
      
      const bufferSize = this.ctx.sampleRate * 0.025; 
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let j = 0; j < bufferSize; j++) {
        data[j] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = isTock ? 750 : 1400;
      filter.Q.value = 11;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.38, start);
      gain.gain.exponentialRampToValueAtTime(0.005, start + 0.02);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(start);
      noise.stop(start + 0.022);
    }
  }

  // --- 10. VINTAGE TELEPHONE ---
  playPhone() {
    this.init();
    const now = this.ctx.currentTime;
    
    for (let phrase = 0; phrase < 2; phrase++) {
      const phraseStart = now + phrase * 0.95;
      
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc1.type = 'sine';
      osc1.frequency.value = 420;
      osc2.type = 'sine';
      osc2.frequency.value = 475;
      
      gain.gain.setValueAtTime(0, phraseStart);
      gain.gain.linearRampToValueAtTime(0.35, phraseStart + 0.04);
      
      const ringPulses = 12;
      for (let p = 0; p < ringPulses; p++) {
        const pulseTime = phraseStart + (p / ringPulses) * 0.5;
        gain.gain.setValueAtTime(0.35, pulseTime);
        gain.gain.setValueAtTime(0, pulseTime + 0.025);
      }
      
      gain.gain.setValueAtTime(0, phraseStart + 0.52);
      gain.gain.exponentialRampToValueAtTime(0.005, phraseStart + 0.56);
      
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc1.start(phraseStart);
      osc2.start(phraseStart);
      osc1.stop(phraseStart + 0.57);
      osc2.stop(phraseStart + 0.57);
    }
  }

  playSuccessChime() {
    this.init();
    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
    notes.forEach((f, index) => {
      const start = now + index * 0.1;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.2, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.4);
    });
  }
}

const soundSynth = new AudioEngine();

const soundItemsRaw = [
  {
    id: 1,
    name: 'Dog 🐶',
    emoji: '🐶',
    sticker: '🏅 Playful Pup',
    stickerColor: 'bg-yellow-300',
    synth: () => soundSynth.playDog()
  },
  {
    id: 2,
    name: 'Cat 🐱',
    emoji: '🐱',
    sticker: '🎨 Cozy Cat',
    stickerColor: 'bg-pink-300',
    synth: () => soundSynth.playCat()
  },
  {
    id: 3,
    name: 'Cow 🐮',
    emoji: '🐮',
    sticker: '🥛 Super Moo',
    stickerColor: 'bg-emerald-300',
    synth: () => soundSynth.playCow()
  },
  {
    id: 4,
    name: 'Duck 🦆',
    emoji: '🦆',
    sticker: '🌊 Splash Duck',
    stickerColor: 'bg-cyan-300',
    synth: () => soundSynth.playDuck()
  },
  {
    id: 5,
    name: 'Frog 🐸',
    emoji: '🐸',
    sticker: '🍀 Lilypad Leap',
    stickerColor: 'bg-green-400',
    synth: () => soundSynth.playFrog()
  },
  {
    id: 6,
    name: 'Bee 🐝',
    emoji: '🐝',
    sticker: '🍯 Busy Bee',
    stickerColor: 'bg-amber-300',
    synth: () => soundSynth.playBee()
  },
  {
    id: 7,
    name: 'Car 🚗',
    emoji: '🚗',
    sticker: '⚡ Fast Racer',
    stickerColor: 'bg-red-400',
    synth: () => soundSynth.playCarHorn()
  },
  {
    id: 8,
    name: 'Train 🚂',
    emoji: '🚂',
    sticker: '🎫 Golden Ticket',
    stickerColor: 'bg-purple-300',
    synth: () => soundSynth.playTrain()
  },
  {
    id: 9,
    name: 'Clock ⏰',
    emoji: '⏰',
    sticker: '⏳ Time Master',
    stickerColor: 'bg-orange-300',
    synth: () => soundSynth.playClock()
  },
  {
    id: 10,
    name: 'Telephone ☎️',
    emoji: '☎️',
    sticker: '📞 Chatty Bell',
    stickerColor: 'bg-sky-300',
    synth: () => soundSynth.playPhone()
  }
];

function App() {
  const [items, setItems] = useState(soundItemsRaw);
  const [gameState, setGameState] = useState(
    soundItemsRaw.reduce((acc, item) => {
      acc[item.id] = {
        guessed: false, // will act as "revealed"
        playing: false
      };
      return acc;
    }, {})
  );
  
  const [score, setScore] = useState(0);
  const [congratsActive, setCongratsActive] = useState(false);
  const [soundLock, setSoundLock] = useState(false);
  const [helpSpeakerActive, setHelpSpeakerActive] = useState(false);

  const readInstructions = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setHelpSpeakerActive(true);
      const utterance = new SpeechSynthesisUtterance(
        "Hi friends! Press the big yellow buttons to hear a mystery sound. Tell your teacher or class what you think is making the sound, and then tap Reveal Answer to see if you got it right!"
      );
      utterance.pitch = 1.35; 
      utterance.rate = 0.9;
      utterance.onend = () => setHelpSpeakerActive(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const triggerSound = (id, synthFn) => {
    if (soundLock) return;
    setSoundLock(true);
    
    setGameState(prev => ({
      ...prev,
      [id]: { ...prev[id], playing: true }
    }));

    synthFn();

    setTimeout(() => {
      setGameState(prev => ({
        ...prev,
        [id]: { ...prev[id], playing: false }
      }));
      setSoundLock(false);
    }, 1200);
  };

  const revealCard = (id) => {
    if (gameState[id].guessed) return; // already revealed
    
    soundSynth.playSuccessChime();
    setGameState(prev => ({
      ...prev,
      [id]: { ...prev[id], guessed: true }
    }));
    
    const newScore = score + 1;
    setScore(newScore);

    if (newScore === 10) {
      setTimeout(() => {
        setCongratsActive(true);
      }, 1000);
    }
  };

  const hideCard = (id) => {
    if (!gameState[id].guessed) return;
    
    setGameState(prev => ({
      ...prev,
      [id]: { ...prev[id], guessed: false }
    }));
    setScore(prev => Math.max(0, prev - 1));
  };

  const restartGame = () => {
    setGameState(
      soundItemsRaw.reduce((acc, item) => {
        acc[item.id] = {
          guessed: false,
          playing: false
        };
        return acc;
      }, {})
    );
    setScore(0);
    setCongratsActive(false);
  };

  return (
    <div className="neo-bg min-h-screen pb-20 px-4 md:px-8">
      <style>{customStyles}</style>

      <div className="max-w-6xl mx-auto flex flex-col justify-between">
        
        {/* HEADER */}
        <header className="pt-8 pb-4">
          <div className="bg-[#fcf800] neo-border neo-shadow p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 rounded-none relative">
            <div className="text-center md:text-left">
              <span className="bg-black text-[#00ffcc] text-xs font-black uppercase px-3 py-1 neo-border tracking-widest inline-block mb-3">
                GRADE 1 LISTENING GAME 👂
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-black leading-none uppercase">
                What's That Sound?
              </h1>
              <p className="text-md font-semibold text-gray-800 mt-2">
                Listen to the mystery sound, make your guess, then reveal the answer!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto shrink-0">
              {/* Voice Assist Button */}
              <button
                onClick={readInstructions}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 bg-[#ff53cd] text-black font-extrabold px-5 py-3 neo-border neo-shadow-sm neo-button-hover active:translate-x-0 active:translate-y-0 active:shadow-none ${
                  helpSpeakerActive ? 'animate-bounce' : ''
                }`}
              >
                <HelpCircle className="w-6 h-6" />
                <span>HELP ME READ!</span>
              </button>

              {/* Solved / Score counter */}
              <div className="bg-[#00ffcc] text-black font-black text-xl neo-border neo-shadow-sm px-6 py-3 shrink-0 flex items-center justify-center gap-2">
                <Star className="w-6 h-6 fill-black" />
                <span>REVEALED:</span>
                <span className="bg-white px-3 py-1 neo-border text-2xl">{score} / 10</span>
              </div>
            </div>
          </div>
        </header>

        {}
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-6">
          {items.map((item, index) => {
            const itemState = gameState[item.id];
            const hasRevealed = itemState.guessed;
            const isPlaying = itemState.playing;

            // Soft palette loop
            const palettes = [
              'bg-[#ffe6e6]', // soft red
              'bg-[#e6f9ff]', // soft blue
              'bg-[#f5e6ff]', // soft purple
              'bg-[#e6fff2]', // soft green
              'bg-[#fffbe6]'  // soft yellow
            ];
            const bgTheme = palettes[index % palettes.length];

            return (
              <div
                key={item.id}
                className={`neo-border neo-shadow-lg p-6 flex flex-col justify-between transition-all ${bgTheme} ${
                  hasRevealed ? 'opacity-95' : ''
                }`}
              >
                {/* Card Title Header Block */}
                <div className="flex justify-between items-center pb-4 mb-4 border-b-4 border-dashed border-black">
                  <span className="bg-black text-white text-sm font-black px-3 py-1 neo-border">
                    SOUND #{index + 1}
                  </span>
                  {hasRevealed ? (
                    <span className="bg-[#00ffcc] text-black font-black text-xs px-3 py-1 neo-border flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 stroke-[3px]" /> REVEALED
                    </span>
                  ) : (
                    <span className="bg-[#ff53cd] text-black font-black text-xs px-3 py-1 neo-border">
                      MYSTERY 🤫
                    </span>
                  )}
                </div>

                {/* Speaker Box & Play States */}
                <div className="flex flex-col items-center py-6">
                  {!hasRevealed ? (
                    <div className="relative w-28 h-28 flex items-center justify-center mb-6">
                      <div className="absolute inset-0 bg-white neo-border neo-shadow rounded-full wobble-element flex items-center justify-center">
                        <span className="text-5xl font-black text-black">?</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-28 h-28 flex items-center justify-center mb-6">
                      <div className="absolute inset-0 bg-[#00ffcc] neo-border neo-shadow rounded-full flex items-center justify-center animate-bounce">
                        <span className="text-6xl">{item.emoji}</span>
                      </div>
                    </div>
                  )}

                  {/* Play trigger */}
                  <button
                    onClick={() => triggerSound(item.id, item.synth)}
                    className={`w-full max-w-[200px] flex items-center justify-center gap-3 py-4 text-lg font-black text-black neo-border neo-shadow neo-button-hover active:translate-y-[2px] ${
                      isPlaying 
                        ? 'bg-[#00ffcc] animate-pulse' 
                        : 'bg-[#fcf800]'
                    }`}
                  >
                    {isPlaying ? (
                      <div className="flex items-end gap-1 h-6">
                        <div className="w-1 bg-black wave-bar" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-1 bg-black wave-bar" style={{ animationDelay: '0.3s' }}></div>
                        <div className="w-1 bg-black wave-bar" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    ) : (
                      <Volume2 className="w-6 h-6" />
                    )}
                    <span>{isPlaying ? 'PLAYING...' : 'HEAR SOUND'}</span>
                  </button>
                </div>

                {}
                <div className="mt-4 pt-4 border-t-4 border-black">
                  {!hasRevealed ? (
                    <div className="flex flex-col gap-2">
                      <p className="text-center font-extrabold text-sm text-black mb-2 italic">
                        "Say what you hear out loud!"
                      </p>
                      <button
                        onClick={() => revealCard(item.id)}
                        className="w-full py-3 px-4 font-black neo-border text-center bg-[#00ffcc] neo-shadow-sm neo-button-hover text-black flex items-center justify-center gap-2"
                      >
                        <Eye className="w-5 h-5 stroke-[2.5px]" />
                        <span>REVEAL ANSWER 🤫</span>
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <div className="text-center bg-white neo-border p-3 neo-shadow-sm flex flex-col items-center justify-center">
                        <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">It was...</span>
                        <p className="text-2xl font-black text-black uppercase">
                          {item.name}
                        </p>
                      </div>
                      
                      <button
                        onClick={() => hideCard(item.id)}
                        className="w-full py-1 text-xs font-bold text-gray-500 underline hover:text-black flex items-center justify-center gap-1"
                      >
                        <EyeOff className="w-3.5 h-3.5" /> Hide answer again
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </main>

        {}
        <section className="mt-12 bg-white neo-border neo-shadow p-6 md:p-8 rounded-none">
          <div className="border-b-4 border-black pb-4 mb-6 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-3xl font-black text-black uppercase flex items-center justify-center md:justify-start gap-2">
                <Award className="w-8 h-8 text-[#ff53cd] fill-[#ff53cd]" /> 
                Your Sticker Book
              </h2>
              <p className="font-semibold text-gray-700 mt-1">
                Unlock all 10 badges by guessing the correct sound! How many can you collect?
              </p>
            </div>
            <div className="bg-[#fcf800] px-4 py-2 neo-border text-black font-black text-sm">
              ✨ COLLECTED: {score} / 10
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {items.map((item, index) => {
              const hasRevealed = gameState[item.id].guessed;
              return (
                <div
                  key={item.id}
                  className={`neo-border p-4 flex flex-col items-center justify-center text-center transition-all ${
                    hasRevealed 
                      ? `${item.stickerColor} scale-105 neo-shadow-sm` 
                      : 'bg-gray-200 border-dashed opacity-50'
                  }`}
                >
                  <div className="text-4xl mb-2">
                    {hasRevealed ? item.emoji : <Lock className="w-8 h-8 text-gray-400 mx-auto" />}
                  </div>
                  <span className="text-xs font-black uppercase text-black">
                    {hasRevealed ? item.sticker : `Badge ${index + 1}`}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {}
        {congratsActive && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-[#00ffcc] neo-border neo-shadow-lg max-w-lg w-full p-8 text-center relative animate-bounce-short">
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#fcf800] text-black font-black text-lg px-6 py-2 neo-border neo-shadow-sm flex items-center gap-2">
                <Sparkle className="w-5 h-5 fill-black" />
                CHAMPION LISTENER!
                <Sparkle className="w-5 h-5 fill-black" />
              </span>
              
              <div className="text-8xl my-6">🏆🎉🎈</div>
              
              <h2 className="text-4xl font-black text-black uppercase leading-tight">
                A PERFECT SCORE!
              </h2>
              
              <p className="font-extrabold text-black mt-4 text-lg">
                Fantastic listening, partner! You discovered all 10 secret sounds and unlocked all your special sticker stamps!
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={restartGame}
                  className="bg-[#fcf800] text-black font-black text-lg px-8 py-4 neo-border neo-shadow neo-button-hover active:translate-x-0 active:translate-y-0 active:shadow-none w-full flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-5 h-5 stroke-[3px]" />
                  PLAY AGAIN!
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <footer className="mt-12 text-center">
          <p className="bg-black text-white px-4 py-2 neo-border inline-block text-xs font-black uppercase">
            🌈 Designed with ❤️ for awesome little learners.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;