import { useState, useEffect } from 'react';
import { Music, Heart, Sparkles, Play, Pause, SkipForward, SkipBack } from 'lucide-react';

function App() {
  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio] = useState(new Audio());
  const [showMessage, setShowMessage] = useState(false);
  const [zoomedPhoto, setZoomedPhoto] = useState<string | null>(null);

  useEffect(() => {
    setTimeout(() => setShowMessage(true), 500);
  }, []);

  const songs = [
    { name: 'Canne à Sucre', url: '/canne_a_sucre.mp3' },
    { name: 'Deux Être', url: '/deux_etre.mp3' },
    { name: 'Malene', url: '/malene.mp3' },
    { name: 'Goodness of God', url: '/goodness_of_god.mp3' },
  ];

  const photos = [
    { url: '/nao1.png', title: 'L\'Aurore' },
    { url: '/nao2.png', title: 'Le Midi' },
    { url: '/nao3.png', title: 'Le Soir' },
    { url: '/nao4.png', title: 'L\'Éternité' },
  ];

  const togglePlay = () => {
    if (isPlaying) {
      audio.pause();
    } else {
      audio.src = songs[currentSong].url;
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    const next = (currentSong + 1) % songs.length;
    setCurrentSong(next);
    audio.src = songs[next].url;
    if (isPlaying) audio.play();
  };

  const prevSong = () => {
    const prev = (currentSong - 1 + songs.length) % songs.length;
    setCurrentSong(prev);
    audio.src = songs[prev].url;
    if (isPlaying) audio.play();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-200 via-purple-200 to-indigo-200 flex items-center justify-center p-4 overflow-hidden">
      {/* Motifs de cœurs flottants */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              transform: `scale(${0.5 + Math.random() * 0.5})`
            }}
          >
            {i % 4 === 0 ? <Heart className="text-pink-400/30" size={16} /> : 
             i % 4 === 1 ? <Sparkles className="text-purple-400/30" size={16} /> :
             i % 4 === 2 ? <Heart className="text-rose-400/30" size={14} /> :
             <Heart className="text-indigo-400/30" size={12} />}
          </div>
        ))}
      </div>

      {/* Bordures jaunes décoratives */}
      <div className="fixed left-0 top-0 bottom-0 w-32 pointer-events-none hidden lg:block">
        <svg className="w-full h-full" viewBox="0 0 100 800" preserveAspectRatio="none">
          <path d="M 10 0 Q 50 100 10 200 Q 70 300 10 400 Q 50 500 10 600 Q 70 700 10 800" 
                stroke="#FFD700" strokeWidth="8" fill="none" strokeLinecap="round"/>
        </svg>
        {/* Photos décoratives à gauche */}
        <div className="absolute top-1/4 left-4">
          <img 
            src={photos[2].url}
            alt="Décoration"
            className="w-40 h-52 object-cover rounded-xl shadow-xl"
          />
        </div>
      </div>
      
      <div className="fixed right-0 top-0 bottom-0 w-32 pointer-events-none hidden lg:block">
        <svg className="w-full h-full" viewBox="0 0 100 800" preserveAspectRatio="none">
          <path d="M 90 0 Q 50 100 90 200 Q 30 300 90 400 Q 50 500 90 600 Q 30 700 90 800" 
                stroke="#FFD700" strokeWidth="8" fill="none" strokeLinecap="round"/>
        </svg>
        {/* Photos décoratives à droite */}
        <div className="absolute top-1/3 right-4">
          <img 
            src={photos[3].url}
            alt="Décoration"
            className="w-40 h-52 object-cover rounded-xl shadow-xl"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className={`bg-white/90 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl transition-all duration-1000 ${showMessage ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mb-4">
              Trois Temps pour t'Aimer ✨
            </h1>
            <p className="text-lg text-gray-600 italic">Un poème d'amour éternel</p>
          </div>

          {/* Grille de 2 photos en haut */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            <div 
              className="relative group overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => setZoomedPhoto(photos[0].url)}
            >
              <img 
                src={photos[0].url}
                alt="Photo 1"
                className="w-full h-[300px] object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div 
              className="relative group overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => setZoomedPhoto(photos[1].url)}
            >
              <img 
                src={photos[1].url}
                alt="Photo 2"
                className="w-full h-[300px] object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Section L'Aurore */}
          <div className="mb-8 flex flex-col md:flex-row gap-6 items-start">
            <img 
              src={photos[0].url} 
              className="w-full md:w-48 h-48 object-cover rounded-xl shadow-lg flex-shrink-0 cursor-pointer hover:scale-105 transition-transform" 
              alt="L'Aurore"
              onClick={() => setZoomedPhoto(photos[0].url)}
            />
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-purple-600 mb-3">L'Aurore</h2>
              <p className="italic leading-relaxed text-gray-700">
                Chaque matin, mon regard se pose sur toi,<br/>
                Comme on accueille l'aurore et ses premiers éclats.<br/>
                Tu es mon rayon de soleil, ma lumière première,<br/>
                Celle qui dissipe l'ombre et change ma terre.
              </p>
            </div>
          </div>

          {/* Section Le Midi */}
          <div className="mb-8 flex flex-col md:flex-row-reverse gap-6 items-start">
            <img 
              src={photos[1].url} 
              className="w-full md:w-48 h-48 object-cover rounded-xl shadow-lg flex-shrink-0 cursor-pointer hover:scale-105 transition-transform" 
              alt="Le Midi"
              onClick={() => setZoomedPhoto(photos[1].url)}
            />
            <div className="flex-1 md:text-right">
              <h2 className="text-2xl font-semibold text-pink-600 mb-3">Le Midi</h2>
              <p className="italic leading-relaxed text-gray-700">
                À l'heure où le midi brûle de mille feux,<br/>
                Ta beauté resplendit, pure sous les cieux.<br/>
                Tel l'astre souverain au milieu du désert,<br/>
                Tu es mon seul oasis, mon univers.
              </p>
            </div>
          </div>

          {/* Section Le Soir */}
          <div className="mb-8 flex flex-col md:flex-row gap-6 items-start">
            <img 
              src={photos[2].url} 
              className="w-full md:w-48 h-48 object-cover rounded-xl shadow-lg flex-shrink-0 cursor-pointer hover:scale-105 transition-transform" 
              alt="Le Soir"
              onClick={() => setZoomedPhoto(photos[2].url)}
            />
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-indigo-600 mb-3">Le Soir</h2>
              <p className="italic leading-relaxed text-gray-700">
                Puis vient le soir, où je capture l'instant,<br/>
                Filmant ton souffle et tes sourires tremblants.<br/>
                Chaque battement de cils, chaque souffle de vie,<br/>
                Éclipse la légende de la grande Néfertiti.
              </p>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent my-8"></div>

          {/* Section L'Éternité */}
          <div className="mb-6 flex flex-col md:flex-row-reverse gap-6 items-start">
            <img 
              src={photos[3].url} 
              className="w-full md:w-48 h-48 object-cover rounded-xl shadow-lg flex-shrink-0 cursor-pointer hover:scale-105 transition-transform" 
              alt="L'Éternité"
              onClick={() => setZoomedPhoto(photos[3].url)}
            />
            <div className="flex-1 md:text-right">
              <h2 className="text-2xl font-semibold text-purple-600 mb-3">L'Éternité</h2>
              <p className="italic leading-relaxed text-gray-700">
                Même si le destin devait nous séparer,<br/>
                Tu resteras l'histoire que j'ai tant aimée.<br/>
                Mais mon cœur le sait : c'est à tes côtés,<br/>
                Que mes lendemains vont enfin s'éveiller.
              </p>
            </div>
          </div>
          
          <p className="italic leading-relaxed text-gray-700 text-center mt-6">
            Je vois déjà l'avenir et le fruit de ton sein,<br/>
            Ces enfants qui demain traceront leur chemin.<br/>
            De ce lien sacré, de cet amour si vrai,<br/>
            <strong className="text-xl text-purple-700">C'est le nom de Papa qu'ils me donneront à jamais.</strong>
          </p>
        </div>
      </div>

      {/* Lecteur de musique avec contrôles */}
      <div className="fixed top-4 right-4 bg-purple-500 rounded-full shadow-lg z-50 p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={prevSong}
            className="p-2 hover:bg-purple-600 rounded-full transition-colors"
            aria-label="Chanson précédente"
          >
            <SkipBack className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={togglePlay}
            className="p-3 bg-white rounded-full hover:bg-gray-100 transition-colors"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-purple-500" />
            ) : (
              <Play className="w-6 h-6 text-purple-500 ml-0.5" />
            )}
          </button>
          <button
            onClick={nextSong}
            className="p-2 hover:bg-purple-600 rounded-full transition-colors"
            aria-label="Chanson suivante"
          >
            <SkipForward className="w-5 h-5 text-white" />
          </button>
          <Music className={`w-5 h-5 text-white ${isPlaying ? 'animate-pulse' : ''}`} />
        </div>
      </div>

      {/* Modal de zoom pour les photos */}
      {zoomedPhoto && (
        <div 
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setZoomedPhoto(null)}
        >
          <div className="relative max-w-6xl max-h-[90vh]">
            <img 
              src={zoomedPhoto} 
              alt="Photo agrandie" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
            <button
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-3 backdrop-blur-sm transition-colors"
              onClick={() => setZoomedPhoto(null)}
              aria-label="Fermer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
