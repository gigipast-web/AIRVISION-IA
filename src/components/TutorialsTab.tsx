import React, { useState, useRef, useEffect } from "react";
import { HairTutorial, TutorialQA } from "../types";
import { MOCK_TUTORIALS } from "../data/mockData";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Gauge,
  Sparkles,
  MessageSquare,
  Search,
  Filter,
  CheckCircle,
  ThumbsUp,
  Send,
  X,
  ExternalLink,
  BookOpen,
  Clock,
  Zap,
  Award,
  ChevronRight,
  Layers,
  ShoppingBag
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export const TutorialsTab: React.FC = () => {
  const { isLightMode } = useTheme();
  const [tutorials, setTutorials] = useState<HairTutorial[]>(MOCK_TUTORIALS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHairType, setSelectedHairType] = useState<string>("Tous");
  const [selectedStyleFilter, setSelectedStyleFilter] = useState<string>("Tous");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("Tous");

  // Selected Active Tutorial for Player
  const [activeTutorial, setActiveTutorial] = useState<HairTutorial | null>(null);

  // Video Controls State
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [videoError, setVideoError] = useState(false);
  const [embedStartSec, setEmbedStartSec] = useState<number>(0);

  // Q&A Input State
  const [newQuestionText, setNewQuestionText] = useState("");
  const [isSubmittingQuestion, setIsSubmittingQuestion] = useState(false);

  const isYouTubeEmbed = Boolean(
    activeTutorial?.videoUrl &&
      (activeTutorial.videoUrl.includes("youtube.com/embed/") ||
        activeTutorial.videoUrl.includes("youtube-nocookie.com/embed/"))
  );
  const hasPlayableVideo = Boolean(activeTutorial?.videoUrl) && !isYouTubeEmbed && !videoError;
  const totalDuration = activeTutorial ? (duration || activeTutorial.durationSecTotal) : 0;

  const extractYouTubeId = (url: string): string => {
    const match = url.match(/embed\/([a-zA-Z0-9_-]{6,})/);
    return match ? match[1] : "";
  };

  const youtubeEmbedSrc =
    isYouTubeEmbed && activeTutorial
      ? `${activeTutorial.videoUrl}?autoplay=1&rel=0&modestbranding=1&playsinline=1&start=${Math.floor(embedStartSec)}`
      : "";
  const youtubeWatchUrl =
    isYouTubeEmbed && activeTutorial
      ? `https://www.youtube.com/watch?v=${extractYouTubeId(activeTutorial.videoUrl)}`
      : "";

  // Synchronized chapter & step index for the interactive guided player
  const activeChapterIndex = activeTutorial
    ? activeTutorial.chapters.reduce((acc, chap, idx) => (currentTime >= chap.timeSec ? idx : acc), 0)
    : 0;
  const activeChapter = activeTutorial?.chapters[activeChapterIndex];

  const activeStepIndex =
    activeTutorial && totalDuration > 0
      ? Math.min(
          activeTutorial.steps.length - 1,
          Math.floor((currentTime / totalDuration) * activeTutorial.steps.length)
        )
      : 0;
  const activeStepText = activeTutorial?.steps[activeStepIndex] || "";

  // Smooth interactive timer playback only when there is no video stream at all
  useEffect(() => {
    if (!activeTutorial || !isPlaying || hasPlayableVideo || isYouTubeEmbed) return;

    const tickMs = 100;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const maxDur = activeTutorial.durationSecTotal;
        const next = prev + (tickMs / 1000) * playbackRate;
        if (next >= maxDur) {
          setIsPlaying(false);
          return maxDur;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(interval);
  }, [activeTutorial, isPlaying, hasPlayableVideo, isYouTubeEmbed, playbackRate]);

  // Filter Logic
  const filteredTutorials = tutorials.filter((tut) => {
    const matchesSearch =
      tut.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tut.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tut.instructorName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesHairType =
      selectedHairType === "Tous" || tut.hairTypeFilter === selectedHairType || tut.hairTypeFilter === "Tous";

    const matchesStyle =
      selectedStyleFilter === "Tous" || tut.styleFilter === selectedStyleFilter;

    const matchesDiff =
      selectedDifficulty === "Tous" || tut.difficulty === selectedDifficulty;

    return matchesSearch && matchesHairType && matchesStyle && matchesDiff;
  });

  // Handle Video / Guided Player Events
  const handlePlayPause = () => {
    if (!activeTutorial) return;

    if (hasPlayableVideo && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            setVideoError(true);
            setIsPlaying(true);
          });
      }
      return;
    }

    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (currentTime >= totalDuration && totalDuration > 0) {
        setCurrentTime(0);
      }
      setIsPlaying(true);
    }
  };

  const handleSeek = (secondsDelta: number) => {
    if (!activeTutorial) return;
    const maxDur = hasPlayableVideo && videoRef.current?.duration ? videoRef.current.duration : totalDuration;
    const baseTime = hasPlayableVideo && videoRef.current ? videoRef.current.currentTime : currentTime;
    const newTime = Math.max(0, Math.min(maxDur, baseTime + secondsDelta));
    if (hasPlayableVideo && videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
    setCurrentTime(newTime);
  };

  const handleJumpToTime = (timeSec: number) => {
    if (!activeTutorial) return;
    if (isYouTubeEmbed) {
      setEmbedStartSec(timeSec);
      setCurrentTime(timeSec);
      setIsPlaying(true);
      return;
    }
    if (hasPlayableVideo && videoRef.current) {
      videoRef.current.currentTime = timeSec;
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setVideoError(true);
          setIsPlaying(true);
        });
    } else {
      setIsPlaying(true);
    }
    setCurrentTime(timeSec);
  };

  const handleChangePlaybackRate = (rate: number) => {
    setPlaybackRate(rate);
    if (hasPlayableVideo && videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      if (videoRef.current.duration) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  const handleScrubberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (hasPlayableVideo && videoRef.current) {
      videoRef.current.currentTime = time;
    }
    setCurrentTime(time);
  };

  const toggleStepCompleted = (stepIdx: number) => {
    if (completedSteps.includes(stepIdx)) {
      setCompletedSteps(completedSteps.filter((i) => i !== stepIdx));
    } else {
      setCompletedSteps([...completedSteps, stepIdx]);
    }
  };

  // Submit Q&A Question with AI Response Simulation
  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim() || !activeTutorial) return;

    setIsSubmittingQuestion(true);
    const userQuestion = newQuestionText.trim();
    setNewQuestionText("");

    setTimeout(() => {
      const newQa: TutorialQA = {
        id: `qa_${Date.now()}`,
        user: "Vous (Sophie B.)",
        userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
        question: userQuestion,
        timestamp: "À l'instant",
        answer: `Merci pour votre question ! Pour "${activeTutorial.title}", en tant que master styliste, je vous conseille de procéder mèche par mèche à température constante (${playbackRate < 1 ? "avec vitesse ralentie" : "vitesse standard"}). Cela garantira un résultat parfait sans altérer la fibre.`,
        answerBy: `${activeTutorial.instructorName} (Expert Visagiste IA)`,
        answerTimestamp: "À l'instant",
        likes: 1
      };

      const updatedTutorials = tutorials.map((t) => {
        if (t.id === activeTutorial.id) {
          return {
            ...t,
            qaList: [newQa, ...t.qaList]
          };
        }
        return t;
      });

      setTutorials(updatedTutorials);
      setActiveTutorial({
        ...activeTutorial,
        qaList: [newQa, ...activeTutorial.qaList]
      });
      setIsSubmittingQuestion(false);
    }, 900);
  };

  const handleLikeQA = (qaId: string) => {
    if (!activeTutorial) return;
    const updatedQa = activeTutorial.qaList.map((qa) => {
      if (qa.id === qaId) {
        return { ...qa, likes: qa.likes + 1 };
      }
      return qa;
    });

    setActiveTutorial({
      ...activeTutorial,
      qaList: updatedQa
    });
  };

  const formatTime = (timeSec: number) => {
    if (isNaN(timeSec)) return "00:00";
    const mins = Math.floor(timeSec / 60);
    const secs = Math.floor(timeSec % 60);
    return `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="space-y-6 pb-28 text-zinc-100">
      {/* Header Banner */}
      <div className={`relative rounded-3xl p-6 border-2 shadow-xl overflow-hidden ${
        isLightMode
          ? "bg-gradient-to-br from-amber-50 via-white to-amber-100/80 border-[#9E7000] shadow-amber-900/10"
          : "bg-gradient-to-br from-zinc-800 via-zinc-800/95 to-amber-900/55 border-[#D4AF37]/70 shadow-[#D4AF37]/10"
      }`}>
        <div className={`absolute top-0 right-0 w-64 h-64 blur-[90px] rounded-full pointer-events-none ${
          isLightMode ? "bg-[#D4AF37]/20" : "bg-[#D4AF37]/20"
        }`} />
        <div className="relative z-10 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-widest border ${
              isLightMode
                ? "bg-[#D4AF37]/20 text-[#6E4900] border-[#9E7000]/60"
                : "bg-[#D4AF37]/25 text-[#F5D061] border-[#F5D061]/50"
            }`}>
              Académie Coiffure & Soins
            </span>
            <span className={`text-[10px] flex items-center gap-1 font-mono ${
              isLightMode ? "text-zinc-700" : "text-zinc-200"
            }`}>
              <Zap className={`w-3 h-3 ${isLightMode ? "text-[#9E7000]" : "text-[#F5D061]"}`} /> Vidéos Interactives
            </span>
          </div>
          <h2 className={`text-2xl font-serif font-bold tracking-wide ${
            isLightMode ? "text-zinc-900" : "text-white"
          }`}>
            Tutoriels & Leçons de Coiffure
          </h2>
          <p className={`text-xs leading-relaxed max-w-md ${
            isLightMode ? "text-zinc-700" : "text-zinc-200"
          }`}>
            Maitrisez les gestes professionnels chez vous. Contrôlez la vitesse de lecture (ralenti), suivez le pas-à-pas interactif et posez vos questions directement aux experts.
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un tuto, un geste (brushing, tresse, boucle)..."
            className="w-full bg-zinc-900/90 border border-zinc-800 focus:border-[#D4AF37] text-xs text-white rounded-2xl pl-10 pr-4 py-3 focus:outline-none transition-all placeholder:text-zinc-500"
          />
        </div>

        {/* Filter Pills */}
        <div className="space-y-2">
          {/* Hair Type Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
              <Filter className="w-3 h-3 text-[#D4AF37]" /> Type :
            </span>
            {["Tous", "Lisses", "Ondulés", "Bouclés", "Crépus"].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedHairType(type)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all whitespace-nowrap ${
                  selectedHairType === type
                    ? "bg-[#D4AF37] text-zinc-950 font-bold shadow-md shadow-[#D4AF37]/20 border border-[#D4AF37]"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Style Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
              <Layers className="w-3 h-3 text-[#D4AF37]" /> Thème :
            </span>
            {["Tous", "Coiffure Express", "Soins & Masques", "Tresses & Chignons", "Brushing & Wavy"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedStyleFilter(cat)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all whitespace-nowrap ${
                  selectedStyleFilter === cat
                    ? "bg-[#D4AF37] text-zinc-950 font-bold border border-[#D4AF37]"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1 flex-shrink-0">
              <Award className="w-3 h-3 text-[#D4AF37]" /> Niveau :
            </span>
            {["Tous", "Débutant", "Intermédiaire", "Avancé"].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all whitespace-nowrap ${
                  selectedDifficulty === diff
                    ? "bg-[#D4AF37] text-zinc-950 font-bold border border-[#D4AF37]"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Tutorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTutorials.map((tutorial) => (
          <div
            key={tutorial.id}
            onClick={() => {
              setActiveTutorial(tutorial);
              setVideoError(false);
              setEmbedStartSec(0);
              setDuration(tutorial.durationSecTotal);
              setCurrentTime(0);
              setCompletedSteps([]);
              setPlaybackRate(1.0);
              setIsPlaying(true);
            }}
            className="group cursor-pointer rounded-3xl bg-zinc-900/90 border border-zinc-800/80 hover:border-[#D4AF37]/50 transition-all overflow-hidden shadow-lg flex flex-col justify-between"
          >
            {/* Thumbnail Header */}
            <div className="relative h-48 overflow-hidden bg-[#111114]">
              <img
                src={tutorial.thumbnailUrl}
                alt={tutorial.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/30 to-transparent" />

              {/* Badges */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="bg-[#09090B]/85 backdrop-blur-md text-[#F5D061] border border-[#D4AF37]/60 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {tutorial.difficulty}
                </span>
                <span className="bg-[#09090B]/80 backdrop-blur-md text-[#F4F4F5] border border-white/20 text-[10px] px-2.5 py-1 rounded-full">
                  Cheveux {tutorial.hairTypeFilter}
                </span>
              </div>

              <span className="absolute top-3 right-3 bg-[#09090B]/85 text-[#FAFAFA] font-mono text-[10px] font-bold px-2.5 py-1 rounded-full border border-white/15 flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#F5D061]" /> {tutorial.durationMin} min
              </span>

              {/* Center Big Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/95 text-[#09090B] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all">
                  <Play className="w-7 h-7 fill-[#09090B] ml-1" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="font-serif font-bold text-base text-[#FAFAFA] group-hover:text-[#F5D061] transition-colors line-clamp-1 drop-shadow">
                  {tutorial.title}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
              <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                {tutorial.description}
              </p>

              {/* Instructor info & Q&A counter */}
              <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img
                    src={tutorial.instructorAvatar}
                    alt={tutorial.instructorName}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-[#D4AF37]/50"
                  />
                  <span className="text-zinc-300 font-medium text-[11px]">{tutorial.instructorName}</span>
                </div>

                <div className="flex items-center gap-1.5 text-zinc-400 text-[11px]">
                  <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{tutorial.qaList.length} Q&A</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTutorials.length === 0 && (
        <div className="p-8 text-center bg-zinc-900/50 rounded-3xl border border-zinc-800 space-y-2">
          <p className="text-sm font-semibold text-zinc-300">Aucun tutoriel ne correspond à votre recherche.</p>
          <p className="text-xs text-zinc-500">Essayez de réinitialiser vos filtres ou de changer de mots-clés.</p>
        </div>
      )}

      {/* INTERACTIVE VIDEO PLAYER & TUTORIAL DETAIL MODAL */}
      {activeTutorial && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-zinc-950 border border-[#D4AF37]/40 sm:rounded-3xl overflow-hidden shadow-2xl my-auto max-h-[96vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest bg-[#D4AF37]/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/30">
                  Lecteur Interactif IA
                </span>
                <span className="text-xs font-semibold text-white truncate max-w-[200px] sm:max-w-xs">
                  {activeTutorial.title}
                </span>
              </div>

              <button
                onClick={() => {
                  if (videoRef.current) videoRef.current.pause();
                  setActiveTutorial(null);
                  setIsPlaying(false);
                }}
                className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 p-4 space-y-5">
              {/* VIDEO PLAYER CONTAINER */}
              <div className="video-player-container preserve-dark relative rounded-2xl overflow-hidden bg-[#09090B] border-2 border-[#D4AF37]/60 shadow-xl">
                {isYouTubeEmbed ? (
                  <>
                    <div className="relative w-full aspect-video bg-[#09090B]">
                      <iframe
                        key={`${activeTutorial.id}-${embedStartSec}`}
                        src={youtubeEmbedSrc}
                        title={activeTutorial.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                    <div className="px-3 py-2.5 bg-[#09090B] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-[11px] text-[#E4E4E7] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Vidéo tutorielle en direct • {activeTutorial.instructorName}
                      </span>
                      <a
                        href={youtubeWatchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#F5D061] hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Ouvrir sur YouTube
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      onClick={handlePlayPause}
                      className="relative w-full h-64 sm:h-72 overflow-hidden cursor-pointer bg-[#09090B]"
                    >
                      {hasPlayableVideo ? (
                        <video
                          ref={videoRef}
                          src={activeTutorial.videoUrl}
                          poster={activeTutorial.thumbnailUrl}
                          playsInline
                          onTimeUpdate={handleTimeUpdate}
                          onError={() => setVideoError(true)}
                          onEnded={() => setIsPlaying(false)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <img
                            src={activeTutorial.thumbnailUrl}
                            alt={activeTutorial.title}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover object-top transition-transform duration-1000 ease-out ${
                              isPlaying ? "scale-110" : "scale-100"
                            }`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/35 to-[#09090B]/40" />

                          {/* Center Play Overlay when paused */}
                          {!isPlaying && (
                            <div className="absolute inset-0 flex items-center justify-center pb-8">
                              <div className="w-16 h-16 rounded-full bg-[#D4AF37]/95 text-[#09090B] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
                                <Play className="w-8 h-8 fill-[#09090B] ml-1" />
                              </div>
                            </div>
                          )}

                          {/* Live Synchronized Chapter & Step Subtitle Card */}
                          <div className="absolute bottom-3 left-3 right-3 bg-[#09090B]/85 backdrop-blur-md border border-[#D4AF37]/40 rounded-xl p-3 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5D061] truncate">
                                {activeChapter?.title || `Étape ${activeStepIndex + 1}`}
                              </span>
                              <span className="text-[10px] font-mono text-[#E4E4E7] flex-shrink-0">
                                Étape {activeStepIndex + 1}/{activeTutorial.steps.length}
                              </span>
                            </div>
                            <p className="text-xs text-[#FAFAFA] leading-snug line-clamp-2">
                              {activeStepText}
                            </p>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Overlaid Speed Indicator */}
                    {playbackRate !== 1.0 && (
                      <div className="absolute top-3 left-3 bg-amber-500 text-[#09090B] font-bold text-[10px] px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 pointer-events-none">
                        <Gauge className="w-3 h-3" /> Vitesse {playbackRate}x {playbackRate < 1 ? "(Ralenti)" : "(Accéléré)"}
                      </div>
                    )}

                    {/* Custom Overlay Video Controls Bar */}
                    <div className="p-3 bg-[#09090B] border-t border-white/10 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#E4E4E7]">
                        <span className="text-[10px] w-9">{formatTime(currentTime)}</span>
                        <input
                          type="range"
                          min={0}
                          max={totalDuration || 1}
                          step={1}
                          value={currentTime}
                          onChange={handleScrubberChange}
                          className="w-full accent-[#D4AF37] h-1.5 bg-[#27272A] rounded-lg cursor-pointer"
                        />
                        <span className="text-[10px] w-9 text-right">{formatTime(totalDuration)}</span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleSeek(-10)}
                            title="Reculer de 10s"
                            className="p-1.5 rounded-xl bg-[#18181B] hover:bg-[#27272A] text-[#E4E4E7] border border-[#3F3F46]"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>

                          <button
                            onClick={handlePlayPause}
                            className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#09090B] font-bold text-xs flex items-center gap-1.5 shadow-md"
                          >
                            {isPlaying ? (
                              <>
                                <Pause className="w-4 h-4 fill-[#09090B]" /> Pause
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4 fill-[#09090B]" /> {currentTime >= totalDuration && totalDuration > 0 ? "Rejouer" : "Lecture"}
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => handleSeek(10)}
                            title="Avancer de 10s"
                            className="p-1.5 rounded-xl bg-[#18181B] hover:bg-[#27272A] text-[#E4E4E7] border border-[#3F3F46]"
                          >
                            <RotateCw className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1 bg-[#18181B] p-1 rounded-xl border border-[#3F3F46]">
                          <Gauge className="w-3.5 h-3.5 text-[#F5D061] ml-1" />
                          {[0.5, 0.75, 1.0, 1.25, 1.5].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => handleChangePlaybackRate(rate)}
                              className={`text-[10px] px-2 py-0.5 rounded-lg font-bold transition-all ${
                                playbackRate === rate
                                  ? "bg-[#D4AF37] text-[#09090B]"
                                  : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                              }`}
                            >
                              {rate}x
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* CHAPTER TIMESTAMPS BAR */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Chapitres du Tutoriel (Accès direct)
                </span>
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {activeTutorial.chapters.map((chap, idx) => {
                    const isActiveChap = idx === activeChapterIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleJumpToTime(chap.timeSec)}
                        className={`p-2.5 rounded-2xl border-2 text-left whitespace-nowrap transition-all flex-shrink-0 ${
                          isActiveChap
                            ? "bg-[#D4AF37]/20 border-[#D4AF37] shadow-sm"
                            : "bg-zinc-900 border-zinc-800 hover:border-[#D4AF37]/60"
                        }`}
                      >
                        <span className="font-mono text-xs text-[#D4AF37] font-bold block">{chap.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP-BY-STEP INTERACTIVE CHECKLIST */}
              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <h4 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                    Étapes Pas-à-Pas ({completedSteps.length}/{activeTutorial.steps.length} réalisées)
                  </h4>
                  <span className="text-[10px] text-zinc-400">Cochez au fur et à mesure !</span>
                </div>

                <div className="space-y-2">
                  {activeTutorial.steps.map((step, idx) => {
                    const isDone = completedSteps.includes(idx);
                    const isCurrent = idx === activeStepIndex && !isDone;
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleStepCompleted(idx)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                          isDone
                            ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-200"
                            : isCurrent
                              ? "bg-[#D4AF37]/15 border-[#D4AF37] text-white"
                              : "bg-zinc-950 border-zinc-800/80 text-zinc-300 hover:border-zinc-700"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                            isDone
                              ? "bg-emerald-500 border-emerald-400 text-zinc-950"
                              : isCurrent
                                ? "bg-[#D4AF37] border-[#D4AF37] text-[#09090B] font-bold"
                                : "border-zinc-700 text-zinc-500"
                          }`}
                        >
                          {isDone ? <CheckCircle className="w-3.5 h-3.5 stroke-[3]" /> : <span className="text-[10px] font-mono">{idx + 1}</span>}
                        </div>
                        <p className={`text-xs leading-relaxed ${isDone ? "line-through text-emerald-300/70" : "text-zinc-200"}`}>
                          {step}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* PRODUCTS REQUIRED */}
              <div className="p-3.5 rounded-2xl bg-[#D4AF37]/5 border border-[#D4AF37]/30 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  <div>
                    <span className="font-semibold text-white">Produits recommandés pour ce tuto :</span>
                    <span className="text-zinc-400 block text-[11px]">{activeTutorial.productsUsed.join(" • ")}</span>
                  </div>
                </div>
              </div>

              {/* INTERACTIVE Q&A SECTION */}
              <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <h4 className="font-serif font-bold text-sm text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                    Q&A & Entraide ({activeTutorial.qaList.length} questions)
                  </h4>
                  <span className="text-[10px] text-amber-400 font-bold uppercase">Réponse Coiffeur IA</span>
                </div>

                {/* Question Input Form */}
                <form onSubmit={handleAddQuestion} className="flex gap-2">
                  <input
                    type="text"
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    placeholder="Posez une question sur ce tuto..."
                    className="flex-1 bg-zinc-950 border border-zinc-800 focus:border-[#D4AF37] text-xs text-white rounded-xl px-3 py-2.5 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isSubmittingQuestion || !newQuestionText.trim()}
                    className="bg-[#D4AF37] hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1 shadow-md transition-all"
                  >
                    {isSubmittingQuestion ? (
                      "Envoi..."
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" /> Poser
                      </>
                    )}
                  </button>
                </form>

                {/* Q&A List */}
                <div className="space-y-3 pt-2">
                  {activeTutorial.qaList.map((qa) => (
                    <div key={qa.id} className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800/80 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-[10px] text-[#D4AF37]">
                            {qa.user.charAt(0)}
                          </div>
                          <span className="font-semibold text-white">{qa.user}</span>
                          <span className="text-[10px] text-zinc-500">{qa.timestamp}</span>
                        </div>

                        <button
                          onClick={() => handleLikeQA(qa.id)}
                          className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-[#D4AF37] bg-zinc-900 px-2 py-0.5 rounded-lg border border-zinc-800"
                        >
                          <ThumbsUp className="w-3 h-3" /> {qa.likes}
                        </button>
                      </div>

                      <p className="text-xs text-zinc-200 pl-8 font-medium">"{qa.question}"</p>

                      {/* Instructor / AI Answer */}
                      {qa.answer && (
                        <div className="ml-8 mt-2 p-3 rounded-xl bg-amber-950/20 border border-[#D4AF37]/30 text-xs space-y-1">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#D4AF37]">
                            <Sparkles className="w-3 h-3" />
                            {qa.answerBy || "Réponse de l'Expert"}
                            <span className="text-[10px] text-zinc-400 font-normal">({qa.answerTimestamp})</span>
                          </div>
                          <p className="text-zinc-300 text-[11px] leading-relaxed">{qa.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}

                  {activeTutorial.qaList.length === 0 && (
                    <p className="text-xs text-zinc-500 text-center py-2">
                      Soyez la première personne à poser une question sur ce tutoriel !
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
