import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, MousePointer2, Sparkles, Calendar, Clock, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import Logo from './assets/logo.svg';
import TeamPhoto from './assets/fotoblue.png';

function App() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send data to a backend
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden font-sans selection:bg-blue-500 selection:text-white relative">
      
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-800/20 rounded-full blur-[120px] animate-pulse delay-700" />
        <div className="absolute top-[20%] right-[20%] w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[80px]" />
      </div>

      {/* Desktop Background Image */}
      <div className="absolute inset-0 z-0 hidden lg:block pointer-events-none">
        <img 
          src={TeamPhoto} 
          alt="" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-[#020617]/50 mix-blend-multiply" /> {/* Overlay to blend better */}
      </div>

      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full z-50 py-6 md:py-8">
        <div className="container mx-auto px-4 flex justify-center md:justify-start">
          <img src={Logo} alt="Blue Ocean" className="h-12 md:h-16 w-auto" />
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 pt-24 md:pt-32 relative z-10 flex flex-col min-h-screen">
        
        <main className="flex-grow flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Column: Copy */}
          <div className="flex-1 w-full max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-blue-300 uppercase bg-blue-500/10 rounded-full border border-blue-500/20 backdrop-blur-sm">
                Bootcamp Gratuito
              </span>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent">
                BlueCamp: aprenda edição de vídeo e tenha a chance de trabalhar na <span className="text-blue-500">Blue Ocean</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
                A Blue Ocean abriu um bootcamp gratuito e presencial para quem quer começar na edição de vídeo, mesmo sem experiência nenhuma.
                <br /><br />
                Durante 5 dias, você vai aprender na prática com os nossos editores e sair pronto para criar vídeos profissionais. No final, ainda pode participar do nosso processo seletivo interno!
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                <div className="flex items-center gap-3 bg-slate-800/50 p-4 rounded-xl border border-white/5 backdrop-blur-md hover:bg-slate-800/70 transition-colors">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-sm text-slate-400">Data</p>
                    <p className="font-semibold">1 a 5 de dez</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 p-4 rounded-xl border border-white/5 backdrop-blur-md hover:bg-slate-800/70 transition-colors">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-sm text-slate-400">Horário</p>
                    <p className="font-semibold">7h às 8h</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 p-4 rounded-xl border border-white/5 backdrop-blur-md hover:bg-slate-800/70 transition-colors">
                  <MapPin className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-sm text-slate-400">Local</p>
                    <p className="font-semibold">Blue Ocean</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form / Visuals */}
          <div className="flex-1 w-full max-w-md relative">
            {/* Floating 3D-ish Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -top-20 -right-10 hidden lg:block z-0"
            >
              <Clapperboard className="w-32 h-32 text-blue-500/20 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 hidden lg:block z-0"
            >
               <MousePointer2 className="w-24 h-24 text-indigo-500/20 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
            </motion.div>

             <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute top-10 right-10 z-0"
            >
               <Sparkles className="w-12 h-12 text-yellow-400/30 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
            </motion.div>

            {/* Team Photo - Mobile Only */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative z-10 mb-6 lg:hidden"
            >
              <img 
                src={TeamPhoto} 
                alt="Equipe Blue Ocean" 
                className="w-full h-auto rounded-xl shadow-lg border border-white/10"
              />
            </motion.div>

            {/* Form Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative z-10 bg-slate-900/60 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl shadow-blue-900/20"
            >
              {!formSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white">Garanta sua vaga</h3>
                    <p className="text-blue-300 text-sm">Vagas limitadas</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Nome Completo</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">E-mail</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">WhatsApp</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      placeholder="(00) 00000-0000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Tem conhecimento sobre edição?</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="flex items-center justify-center gap-2 p-3 rounded-lg border border-white/10 bg-slate-800/30 cursor-pointer hover:bg-slate-800/50 transition-all group has-[:checked]:border-blue-500 has-[:checked]:bg-blue-500/10">
                        <input type="radio" name="knowledge" value="sim" className="hidden" />
                        <span className="text-slate-300 group-has-[:checked]:text-blue-400">Sim</span>
                      </label>
                      <label className="flex items-center justify-center gap-2 p-3 rounded-lg border border-white/10 bg-slate-800/30 cursor-pointer hover:bg-slate-800/50 transition-all group has-[:checked]:border-blue-500 has-[:checked]:bg-blue-500/10">
                        <input type="radio" name="knowledge" value="nao" className="hidden" />
                        <span className="text-slate-300 group-has-[:checked]:text-blue-400">Não</span>
                      </label>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/25 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-4 group"
                  >
                    Inscrever-se agora
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              ) : (
                <div className="text-center py-10">
                  <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-4">Inscrição Confirmada!</h3>
                  <p className="text-slate-300 mb-8">Agora, entre no nosso grupo VIP para receber todas as informações do Bootcamp.</p>
                  
                  <a 
                    href="https://chat.whatsapp.com/your-group-link" // Replace with actual link
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-xl shadow-lg shadow-green-500/25 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    Entre no grupo do WhatsApp
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        </main>
        
        <footer className="mt-12 py-6 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} Blue Ocean. Todos os direitos reservados.
        </footer>
      </div>
    </div>
  )
}

export default App
