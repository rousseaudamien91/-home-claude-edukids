import Head from "next/head";
import { useState, useEffect, useRef } from "react";

const PROFILE_GROUPS = [
  { label: "École primaire", emoji: "🏫" },
  { label: "Collège", emoji: "🎒" },
];

const PROFILES = [
  { id: "cp",  label: "CP",  emoji: "🐣", color: "#FF6B6B", age: "6-7 ans",   desc: "Grande Section → CP", group: 0 },
  { id: "ce1", label: "CE1", emoji: "🐥", color: "#FF9F43", age: "7-8 ans",   desc: "CP → CE1",             group: 0 },
  { id: "ce2", label: "CE2", emoji: "🐧", color: "#54A0FF", age: "8-9 ans",   desc: "CE1 → CE2",            group: 0 },
  { id: "cm1", label: "CM1", emoji: "🦊", color: "#5F27CD", age: "9-10 ans",  desc: "CE2 → CM1",            group: 0 },
  { id: "cm2", label: "CM2", emoji: "🦁", color: "#00D2D3", age: "10-11 ans", desc: "CM1 → CM2",            group: 0 },
  { id: "6e",  label: "6ème", emoji: "🚀", color: "#e84393", age: "11-12 ans", desc: "CM2 → 6ème",          group: 1 },
  { id: "5e",  label: "5ème", emoji: "⚡", color: "#8e44ad", age: "12-13 ans", desc: "6ème → 5ème",         group: 1 },
  { id: "4e",  label: "4ème", emoji: "🔭", color: "#2980b9", age: "13-14 ans", desc: "5ème → 4ème",         group: 1 },
  { id: "3e",  label: "3ème", emoji: "🎓", color: "#27ae60", age: "14-15 ans", desc: "4ème → 3ème",         group: 1 },
];

const COURSES = {
  cp: [
    { id: "lettres", icon: "📖", title: "Les Lettres", color: "#FF6B6B", desc: "Apprendre l'alphabet et les sons", xp: 50 },
    { id: "chiffres", icon: "🔢", title: "Les Chiffres", color: "#FF9F43", desc: "Compter jusqu'à 20", xp: 40 },
    { id: "formes", icon: "🔷", title: "Les Formes", color: "#54A0FF", desc: "Reconnaître les formes géométriques", xp: 30 },
  ],
  ce1: [
    { id: "lecture", icon: "📚", title: "Lecture", color: "#FF6B6B", desc: "Lire des phrases simples", xp: 60 },
    { id: "addition", icon: "➕", title: "Addition", color: "#FF9F43", desc: "Additions jusqu'à 100", xp: 55 },
    { id: "nature", icon: "🌿", title: "Nature & Vie", color: "#26de81", desc: "Les animaux et les plantes", xp: 45 },
  ],
  ce2: [
    { id: "grammaire", icon: "✏️", title: "Grammaire", color: "#FF6B6B", desc: "Verbes, noms et adjectifs", xp: 70 },
    { id: "multiplication", icon: "✖️", title: "Multiplication", color: "#FF9F43", desc: "Tables de multiplication", xp: 80 },
    { id: "geographie", icon: "🗺️", title: "Géographie", color: "#54A0FF", desc: "La France et ses régions", xp: 65 },
  ],
  cm1: [
    { id: "conjugaison", icon: "📝", title: "Conjugaison", color: "#FF6B6B", desc: "Présent, passé, futur", xp: 90 },
    { id: "fractions", icon: "🍕", title: "Fractions", color: "#FF9F43", desc: "Demi, quart, tiers...", xp: 85 },
    { id: "histoire", icon: "🏰", title: "Histoire", color: "#5F27CD", desc: "La préhistoire et l'Antiquité", xp: 75 },
  ],
  cm2: [
    { id: "orthographe", icon: "🔤", title: "Orthographe", color: "#FF6B6B", desc: "Règles et accords", xp: 100 },
    { id: "geometrie", icon: "📐", title: "Géométrie", color: "#FF9F43", desc: "Aires, périmètres, volumes", xp: 95 },
    { id: "sciences", icon: "🔬", title: "Sciences", color: "#00D2D3", desc: "Corps humain et univers", xp: 90 },
  ],
  "6e": [
    { id: "francais6",  icon: "📖", title: "Français",       color: "#e84393", desc: "Textes narratifs & grammaire",        xp: 110 },
    { id: "maths6",     icon: "🔢", title: "Mathématiques",  color: "#FF9F43", desc: "Nombres relatifs & géométrie",        xp: 120 },
    { id: "histoire6",  icon: "🏛️", title: "Histoire-Géo",   color: "#54A0FF", desc: "Antiquité & continents",              xp: 100 },
    { id: "svt6",       icon: "🌿", title: "SVT",            color: "#26de81", desc: "Cellules, vivant & écosystèmes",      xp: 105 },
    { id: "anglais6",   icon: "🇬🇧", title: "Anglais",        color: "#f9ca24", desc: "Vocabulaire & présent simple",       xp: 95  },
  ],
  "5e": [
    { id: "francais5",  icon: "📝", title: "Français",       color: "#8e44ad", desc: "Récit & argumentation",               xp: 130 },
    { id: "maths5",     icon: "📐", title: "Mathématiques",  color: "#FF9F43", desc: "Fractions, puissances & proportions", xp: 140 },
    { id: "histoire5",  icon: "⚔️", title: "Histoire-Géo",   color: "#54A0FF", desc: "Moyen Âge & mondialisation",          xp: 120 },
    { id: "physique5",  icon: "⚗️", title: "Physique-Chimie",color: "#fd79a8", desc: "Matière, lumière & énergie",          xp: 135 },
    { id: "anglais5",   icon: "🇬🇧", title: "Anglais",        color: "#f9ca24", desc: "Passé simple & expression orale",    xp: 115 },
  ],
  "4e": [
    { id: "francais4",  icon: "🖊️", title: "Français",       color: "#2980b9", desc: "Poésie, roman & argumentation",       xp: 150 },
    { id: "maths4",     icon: "📊", title: "Mathématiques",  color: "#FF9F43", desc: "Équations, Pythagore & statistiques", xp: 160 },
    { id: "histoire4",  icon: "🌍", title: "Histoire-Géo",   color: "#54A0FF", desc: "Révolutions & géopolitique",           xp: 140 },
    { id: "physique4",  icon: "⚡", title: "Physique-Chimie",color: "#fd79a8", desc: "Électricité, forces & réactions",      xp: 155 },
    { id: "anglais4",   icon: "🇬🇧", title: "Anglais",        color: "#f9ca24", desc: "Conditionnel & débat",                xp: 135 },
  ],
  "3e": [
    { id: "francais3",  icon: "📜", title: "Français",       color: "#27ae60", desc: "Brevet : textes & rédaction",          xp: 180 },
    { id: "maths3",     icon: "🧮", title: "Mathématiques",  color: "#FF9F43", desc: "Théorème de Thalès & fonctions",       xp: 190 },
    { id: "histoire3",  icon: "🕊️", title: "Histoire-Géo",   color: "#54A0FF", desc: "XXe siècle & monde actuel",           xp: 170 },
    { id: "physique3",  icon: "🔬", title: "Physique-Chimie",color: "#fd79a8", desc: "Chimie organique & ondes",             xp: 185 },
    { id: "anglais3",   icon: "🇬🇧", title: "Anglais",        color: "#f9ca24", desc: "Expression écrite & brevet",          xp: 165 },
  ],
};

const EXERCISES = {
  cp_lettres: {
    title: "Les Lettres",
    questions: [
      { q: "Quelle lettre fait le son 'A' comme dans 🍎 APPLE ?", choices: ["A", "E", "O", "U"], answer: 0, emoji: "🍎" },
      { q: "Quelle lettre commence le mot 🐻 BALLON ?", choices: ["D", "B", "P", "G"], answer: 1, emoji: "🐻" },
      { q: "Trouve la lettre qui fait 'CH' comme dans 🐱 CHAT ?", choices: ["C", "S", "Z", "X"], answer: 0, emoji: "🐱" },
      { q: "Quelle lettre commence 🌈 ROUGE ?", choices: ["L", "B", "R", "M"], answer: 2, emoji: "🌈" },
    ]
  },
  cp_chiffres: {
    title: "Les Chiffres",
    questions: [
      { q: "Combien y a-t-il de 🍎 ?", choices: ["3", "4", "5", "6"], answer: 1, emoji: "🍎🍎🍎🍎", hint: "Compte bien !" },
      { q: "Quel nombre vient après 7 ?", choices: ["6", "9", "8", "10"], answer: 2, emoji: "7️⃣" },
      { q: "Combien font 3 + 2 ?", choices: ["4", "6", "5", "7"], answer: 2, emoji: "➕" },
      { q: "Quel est le plus grand nombre ?", choices: ["12", "9", "15", "7"], answer: 2, emoji: "🔢" },
    ]
  },
  ce2_multiplication: {
    title: "Tables de Multiplication",
    questions: [
      { q: "Combien font 3 × 4 ?", choices: ["10", "12", "14", "9"], answer: 1, emoji: "✖️" },
      { q: "Combien font 5 × 6 ?", choices: ["25", "35", "30", "20"], answer: 2, emoji: "⭐" },
      { q: "Combien font 7 × 8 ?", choices: ["54", "56", "58", "52"], answer: 1, emoji: "🎯" },
      { q: "Combien font 9 × 9 ?", choices: ["81", "72", "90", "63"], answer: 0, emoji: "🏆" },
    ]
  },
  cm1_fractions: {
    title: "Les Fractions",
    questions: [
      { q: "La moitié de 10, c'est ?", choices: ["3", "4", "5", "6"], answer: 2, emoji: "🍕" },
      { q: "1/4 de 20, c'est ?", choices: ["4", "5", "8", "10"], answer: 1, emoji: "🎂" },
      { q: "Quelle fraction est la plus grande ?", choices: ["1/4", "1/2", "1/8", "1/3"], answer: 1, emoji: "📊" },
      { q: "3/4 de 8, c'est ?", choices: ["4", "5", "6", "7"], answer: 2, emoji: "🔢" },
    ]
  },
  "6e_maths6": {
    title: "Mathématiques 6ème",
    questions: [
      { q: "Quel est le résultat de (-3) + 7 ?", choices: ["-10", "4", "-4", "10"], answer: 1, emoji: "🔢" },
      { q: "Quelle est la valeur de 2³ ?", choices: ["6", "9", "8", "5"], answer: 2, emoji: "⚡" },
      { q: "Un rectangle de longueur 8 cm et largeur 5 cm a pour aire ?", choices: ["26 cm²", "40 cm²", "13 cm²", "20 cm²"], answer: 1, emoji: "📐" },
      { q: "Combien font 3/4 + 1/4 ?", choices: ["4/8", "3/16", "1", "2"], answer: 2, emoji: "➕" },
      { q: "Quel est le PGCD de 12 et 8 ?", choices: ["2", "4", "6", "8"], answer: 1, emoji: "🎯" },
    ]
  },
  "6e_francais6": {
    title: "Français 6ème",
    questions: [
      { q: "Quelle est la nature du mot 'rapidement' ?", choices: ["Nom", "Adjectif", "Adverbe", "Verbe"], answer: 2, emoji: "📖" },
      { q: "Quel est le temps de : 'Il mangea une pomme' ?", choices: ["Présent", "Imparfait", "Passé simple", "Futur"], answer: 2, emoji: "⏰" },
      { q: "Quel est le sujet dans : 'Les enfants jouent' ?", choices: ["jouent", "Les", "enfants", "Les enfants"], answer: 3, emoji: "✏️" },
      { q: "Un texte narratif sert à ?", choices: ["Convaincre", "Raconter", "Décrire uniquement", "Expliquer"], answer: 1, emoji: "📚" },
    ]
  },
  "6e_anglais6": {
    title: "Anglais 6ème",
    questions: [
      { q: "How do you say 'chien' in English?", choices: ["Cat", "Bird", "Dog", "Fish"], answer: 2, emoji: "🐶" },
      { q: "Complete: 'She ___ to school every day.'", choices: ["go", "goes", "going", "went"], answer: 1, emoji: "🏫" },
      { q: "What is the plural of 'child'?", choices: ["Childs", "Childrens", "Children", "Childes"], answer: 2, emoji: "👧" },
      { q: "How do you say 'J'ai 12 ans' ?", choices: ["I have 12 years", "I am 12 years old", "I got 12", "My age is 12"], answer: 1, emoji: "🎂" },
    ]
  },
  "5e_maths5": {
    title: "Mathématiques 5ème",
    questions: [
      { q: "Combien font (-5) × (-3) ?", choices: ["-15", "15", "-8", "8"], answer: 1, emoji: "✖️" },
      { q: "Quelle est la valeur de √49 ?", choices: ["6", "8", "7", "9"], answer: 2, emoji: "🔢" },
      { q: "Si 3/x = 6, alors x = ?", choices: ["2", "3", "18", "0.5"], answer: 3, emoji: "⚖️" },
      { q: "Un triangle rectangle a des côtés 3 et 4. L'hypoténuse vaut ?", choices: ["5", "7", "6", "12"], answer: 0, emoji: "📐" },
    ]
  },
  "4e_maths4": {
    title: "Mathématiques 4ème",
    questions: [
      { q: "Résous : 2x + 3 = 11. x = ?", choices: ["3", "4", "7", "5"], answer: 1, emoji: "🧮" },
      { q: "Selon Pythagore, dans un triangle rectangle : a² + b² = ?", choices: ["c", "c²", "2c", "c³"], answer: 1, emoji: "📐" },
      { q: "La médiane d'une série partage les données en ?", choices: ["Deux groupes égaux", "Trois tiers", "Quatre quarts", "Cinq parts"], answer: 0, emoji: "📊" },
      { q: "(-2)⁴ = ?", choices: ["-16", "8", "16", "-8"], answer: 2, emoji: "⚡" },
    ]
  },
  "3e_maths3": {
    title: "Mathématiques 3ème",
    questions: [
      { q: "Si AB/AC = DE/DF, on applique le théorème de ?", choices: ["Pythagore", "Thalès", "Euclide", "Newton"], answer: 1, emoji: "📐" },
      { q: "f(x) = 2x + 1. Quelle est f(3) ?", choices: ["5", "6", "7", "8"], answer: 2, emoji: "📊" },
      { q: "Développe (x+2)(x-3). C'est ?", choices: ["x²-x-6", "x²+x-6", "x²-5x+6", "x²-6"], answer: 0, emoji: "🔢" },
      { q: "Combien font sin(30°) ?", choices: ["√3/2", "1/2", "1", "√2/2"], answer: 1, emoji: "📐" },
    ]
  },
  "3e_histoire3": {
    title: "Histoire-Géo 3ème",
    questions: [
      { q: "Quelle année a eu lieu la Première Guerre Mondiale ?", choices: ["1905-1908", "1914-1918", "1939-1945", "1918-1922"], answer: 1, emoji: "🕊️" },
      { q: "Qui était le général de Gaulle ?", choices: ["Président US", "Chef de la Résistance FR", "Chancelier allemand", "Premier ministre UK"], answer: 1, emoji: "🇫🇷" },
      { q: "La Déclaration universelle des droits de l'homme date de ?", choices: ["1789", "1945", "1948", "1958"], answer: 2, emoji: "📜" },
      { q: "Le mur de Berlin est tombé en ?", choices: ["1985", "1991", "1989", "1987"], answer: 2, emoji: "🧱" },
    ]
  },
  "4e_histoire4": {
    title: "Histoire-Géo 4ème",
    questions: [
      { q: "La Révolution française a eu lieu en ?", choices: ["1776", "1789", "1799", "1804"], answer: 1, emoji: "🌍" },
      { q: "Napoléon Bonaparte fut sacré empereur en ?", choices: ["1799", "1802", "1804", "1815"], answer: 2, emoji: "👑" },
      { q: "Quel pays a le plus de population au monde ?", choices: ["États-Unis", "Inde", "Chine", "Russie"], answer: 1, emoji: "🌐" },
      { q: "La colonisation africaine s'intensifie au ?", choices: ["XVIe siècle", "XVIIe siècle", "XVIIIe siècle", "XIXe siècle"], answer: 3, emoji: "🗺️" },
    ]
  },
  "3e_anglais3": {
    title: "Anglais 3ème",
    questions: [
      { q: "Translate: 'Si j'avais le temps, j'étudierais plus.'", choices: ["If I have time I study more", "If I had time I would study more", "If I have time I would study more", "If I had time I studied more"], answer: 1, emoji: "🇬🇧" },
      { q: "Which sentence is correct?", choices: ["She don't like coffee", "She doesn't likes coffee", "She doesn't like coffee", "She not like coffee"], answer: 2, emoji: "✅" },
      { q: "What is the past participle of 'write'?", choices: ["Writed", "Wrote", "Written", "Writing"], answer: 2, emoji: "✏️" },
      { q: "'Despite' is followed by?", choices: ["A clause", "A noun/gerund", "An infinitive", "An adjective"], answer: 1, emoji: "📝" },
    ]
  },
};

const DEFAULT_EXERCISE = {
  title: "Quiz Express",
  questions: [
    { q: "Quelle est la capitale de la France ?", choices: ["Lyon", "Marseille", "Paris", "Nice"], answer: 2, emoji: "🗼" },
    { q: "Combien font 6 × 7 ?", choices: ["36", "42", "48", "54"], answer: 1, emoji: "✖️" },
    { q: "Quel animal vit dans la mer ?", choices: ["Lion", "Dauphin", "Éléphant", "Girafe"], answer: 1, emoji: "🐬" },
    { q: "Combien y a-t-il de jours dans une semaine ?", choices: ["5", "6", "7", "8"], answer: 2, emoji: "📅" },
  ]
};

const BADGES = [
  { id: "first", icon: "🌟", label: "Première étoile", desc: "Premier exercice réussi !" },
  { id: "perfect", icon: "💎", label: "Sans faute", desc: "Score parfait !" },
  { id: "streak3", icon: "🔥", label: "En feu !", desc: "3 bonnes réponses de suite" },
  { id: "explorer", icon: "🗺️", label: "Explorateur", desc: "3 cours différents explorés" },
  { id: "champion", icon: "🏆", label: "Champion", desc: "100 XP gagnés" },
];

export default function EduKids() {
  const [screen, setScreen] = useState("welcome"); // welcome | profile | home | course | exercise | result | badges
  const [profile, setProfile] = useState(null);
  const [playerName, setPlayerName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [currentCourse, setCurrentCourse] = useState(null);
  const [currentExercise, setCurrentExercise] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [xp, setXp] = useState(0);
  const [badges, setBadges] = useState([]);
  const [exploredCourses, setExploredCourses] = useState([]);
  const [showBadge, setShowBadge] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [particles, setParticles] = useState([]);
  const [levelProgress, setLevelProgress] = useState(0);
  const particleId = useRef(0);

  const level = Math.floor(xp / 100) + 1;
  const levelXP = xp % 100;

  useEffect(() => { setLevelProgress(levelXP); }, [levelXP]);

  const triggerParticles = (good) => {
    const newParticles = Array.from({ length: good ? 12 : 4 }, (_, i) => ({
      id: particleId.current++,
      x: Math.random() * 80 + 10,
      emoji: good ? ["⭐", "✨", "💫", "🎉"][Math.floor(Math.random() * 4)] : ["💨", "😅"][Math.floor(Math.random() * 2)],
    }));
    setParticles(p => [...p, ...newParticles]);
    setTimeout(() => setParticles(p => p.filter(x => !newParticles.find(n => n.id === x.id))), 1200);
  };

  const unlockBadge = (id) => {
    if (!badges.includes(id)) {
      setBadges(b => [...b, id]);
      const badge = BADGES.find(b => b.id === id);
      setShowBadge(badge);
      setTimeout(() => setShowBadge(null), 2500);
    }
  };

  const startExercise = (course) => {
    setCurrentCourse(course);
    const key = `${profile.id}_${course.id}`;
    const ex = EXERCISES[key] || DEFAULT_EXERCISE;
    setCurrentExercise(ex);
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setAnswers([]);
    if (!exploredCourses.includes(course.id)) {
      const newExplored = [...exploredCourses, course.id];
      setExploredCourses(newExplored);
      if (newExplored.length >= 3) unlockBadge("explorer");
    }
    setScreen("exercise");
  };

  const handleAnswer = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    const q = currentExercise.questions[qIndex];
    const correct = idx === q.answer;
    const newAnswers = [...answers, correct];
    setAnswers(newAnswers);

    if (correct) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setScore(s => s + 1);
      triggerParticles(true);
      if (newStreak === 3) unlockBadge("streak3");
    } else {
      setStreak(0);
      triggerParticles(false);
    }

    setTimeout(() => {
      if (qIndex + 1 >= currentExercise.questions.length) {
        finishExercise(newAnswers);
      } else {
        setQIndex(i => i + 1);
        setSelected(null);
      }
    }, 900);
  };

  const finishExercise = (finalAnswers) => {
    const finalScore = finalAnswers.filter(Boolean).length;
    const earnedXP = finalScore * (currentCourse?.xp ? Math.floor(currentCourse.xp / currentExercise.questions.length) : 20);
    const newXP = xp + earnedXP;
    setXp(newXP);
    if (finalScore === currentExercise.questions.length) unlockBadge("perfect");
    if (!badges.includes("first")) unlockBadge("first");
    if (newXP >= 100) unlockBadge("champion");
    setScreen("result");
  };

  const stars = Math.round((score / (currentExercise?.questions.length || 1)) * 3);

  // STYLES
  const profileColor = profile?.color || "#FF6B6B";

  return (
    <>
    <Head>
      <title>EduKids – Apprends en t'amusant !</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap" rel="stylesheet" />
    </Head>
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      fontFamily: "'Nunito', 'Comic Sans MS', cursive, sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Floating background shapes */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        {["🌟", "⭐", "✨", "💫", "🌙", "☁️"].map((e, i) => (
          <div key={i} style={{
            position: "absolute",
            fontSize: `${1.5 + i * 0.4}rem`,
            left: `${10 + i * 15}%`,
            top: `${5 + (i % 3) * 25}%`,
            opacity: 0.15,
            animation: `float${i % 3} ${3 + i}s ease-in-out infinite`,
          }}>{e}</div>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap');
        @keyframes float0 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-15px)} }
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
        @keyframes pop { 0%{transform:scale(0.5);opacity:0} 60%{transform:scale(1.2)} 100%{transform:scale(1);opacity:1} }
        @keyframes slideUp { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }
        @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-5px)} 75%{transform:translateX(5px)} }
        @keyframes particleRise { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(-80px);opacity:0} }
        @keyframes badgeSlide { 0%{transform:translateX(100%);opacity:0} 20%{transform:translateX(0);opacity:1} 80%{transform:translateX(0);opacity:1} 100%{transform:translateX(100%);opacity:0} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(255,200,0,0.3)} 50%{box-shadow:0 0 40px rgba(255,200,0,0.7)} }
        @keyframes bounce { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }
        .btn { cursor:pointer; border:none; outline:none; }
        .choice-btn:hover { transform: scale(1.03) !important; }
        .course-card:hover { transform: translateY(-4px) scale(1.02) !important; }
      `}</style>

      {/* Particles */}
      {particles.map(p => (
        <div key={p.id} style={{
          position: "fixed", left: `${p.x}%`, bottom: "40%",
          fontSize: "1.8rem", zIndex: 999, pointerEvents: "none",
          animation: "particleRise 1.2s ease-out forwards",
        }}>{p.emoji}</div>
      ))}

      {/* Badge unlock toast */}
      {showBadge && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 1000,
          background: "linear-gradient(135deg, #f9ca24, #f0932b)",
          borderRadius: 20, padding: "16px 24px",
          display: "flex", alignItems: "center", gap: 12,
          animation: "badgeSlide 2.5s ease-in-out forwards",
          boxShadow: "0 8px 30px rgba(249,202,36,0.5)",
        }}>
          <span style={{ fontSize: "2rem" }}>{showBadge.icon}</span>
          <div>
            <div style={{ color: "#fff", fontWeight: 900, fontSize: "0.95rem" }}>Badge débloqué !</div>
            <div style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.8rem" }}>{showBadge.label}</div>
          </div>
        </div>
      )}

      <div style={{ position: "relative", zIndex: 1, maxWidth: 480, margin: "0 auto", padding: "20px 16px", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

        {/* WELCOME */}
        {screen === "welcome" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, animation: "slideUp 0.5s ease" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "5rem", animation: "bounce 2s ease-in-out infinite" }}>🚀</div>
              <h1 style={{ color: "#fff", fontSize: "2.8rem", fontWeight: 900, margin: "8px 0 4px", lineHeight: 1.1, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>
                Edu<span style={{ color: "#f9ca24" }}>Kids</span>
              </h1>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.1rem", margin: 0 }}>Apprends en t'amusant ! 🎮</p>
            </div>

            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 24, padding: 28, width: "100%", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <p style={{ color: "rgba(255,255,255,0.8)", textAlign: "center", marginBottom: 16, fontWeight: 700, fontSize: "1.1rem" }}>
                👋 Comment tu t'appelles ?
              </p>
              <input
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && nameInput.trim() && (setPlayerName(nameInput.trim()), setScreen("profile"))}
                placeholder="Ton prénom..."
                style={{
                  width: "100%", padding: "14px 18px", borderRadius: 16, border: "2px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: "1.2rem", fontFamily: "inherit",
                  fontWeight: 700, outline: "none", boxSizing: "border-box", textAlign: "center",
                }}
              />
            </div>

            <button className="btn" onClick={() => nameInput.trim() && (setPlayerName(nameInput.trim()), setScreen("profile"))}
              style={{
                background: "linear-gradient(135deg, #f9ca24, #f0932b)", color: "#fff", fontWeight: 900,
                fontSize: "1.2rem", padding: "16px 48px", borderRadius: 50, boxShadow: "0 8px 30px rgba(249,202,36,0.4)",
                animation: nameInput.trim() ? "glow 2s ease-in-out infinite" : "none", transition: "all 0.2s",
                opacity: nameInput.trim() ? 1 : 0.5,
              }}>
              C'est parti ! 🎉
            </button>
          </div>
        )}

        {/* PROFILE SELECT */}
        {screen === "profile" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, animation: "slideUp 0.4s ease" }}>
            <div style={{ textAlign: "center", paddingTop: 20 }}>
              <div style={{ fontSize: "2rem" }}>👋</div>
              <h2 style={{ color: "#fff", fontSize: "1.8rem", fontWeight: 900, margin: "8px 0 4px" }}>Bonjour {playerName} !</h2>
              <p style={{ color: "rgba(255,255,255,0.6)", margin: 0 }}>Dans quelle classe es-tu ?</p>
            </div>
            {PROFILE_GROUPS.map((group, gi) => (
              <div key={gi}>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: 2, marginBottom: 10 }}>
                  {group.emoji} {group.label}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {PROFILES.filter(p => p.group === gi).map((p, i) => (
                    <button key={p.id} className="btn" onClick={() => { setProfile(p); setScreen("home"); }}
                      style={{
                        background: `linear-gradient(135deg, ${p.color}22, ${p.color}44)`,
                        border: `2px solid ${p.color}66`,
                        borderRadius: 20, padding: "16px 22px", display: "flex", alignItems: "center", gap: 16,
                        color: "#fff", textAlign: "left", animation: `slideUp ${0.3 + i * 0.07}s ease`,
                        transition: "all 0.2s",
                      }}>
                      <div style={{ fontSize: "2.2rem", background: `${p.color}33`, borderRadius: 12, padding: "6px 10px" }}>{p.emoji}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 900, fontSize: "1.2rem" }}>{p.label}</div>
                        <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.82rem" }}>{p.desc} · {p.age}</div>
                      </div>
                      <div style={{ color: p.color, fontSize: "1.4rem" }}>→</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* HOME */}
        {screen === "home" && profile && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, animation: "slideUp 0.4s ease" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 12 }}>
              <div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem" }}>Bonjour 👋</div>
                <div style={{ color: "#fff", fontWeight: 900, fontSize: "1.4rem" }}>{playerName} · <span style={{ color: profileColor }}>{profile.label}</span></div>
              </div>
              <button className="btn" onClick={() => setScreen("badges")}
                style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 14, padding: "10px 14px", color: "#fff", fontSize: "1.4rem", cursor: "pointer" }}>
                🏆
              </button>
            </div>

            {/* XP Bar */}
            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 20, padding: 18, border: "1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ color: "#f9ca24", fontWeight: 900 }}>⚡ Niveau {level}</span>
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>{levelXP}/100 XP</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 50, height: 14, overflow: "hidden" }}>
                <div style={{
                  width: `${levelProgress}%`, height: "100%",
                  background: "linear-gradient(90deg, #f9ca24, #f0932b)",
                  borderRadius: 50, transition: "width 1s ease",
                }} />
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
                {[
                  { icon: "🔥", label: `${streak} streak` },
                  { icon: "⭐", label: `${xp} XP total` },
                  { icon: "🏅", label: `${badges.length} badges` },
                ].map((stat, i) => (
                  <div key={i} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ fontSize: "1.3rem" }}>{stat.icon}</div>
                    <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.75rem", fontWeight: 700 }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Courses */}
            <div>
              <h3 style={{ color: "#fff", fontWeight: 900, fontSize: "1.1rem", margin: "0 0 14px" }}>📚 Tes cours</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {(COURSES[profile.id] || []).map((course, i) => (
                  <button key={course.id} className="btn course-card" onClick={() => startExercise(course)}
                    style={{
                      background: `linear-gradient(135deg, ${course.color}22, ${course.color}11)`,
                      border: `2px solid ${course.color}44`,
                      borderRadius: 20, padding: "16px 20px",
                      display: "flex", alignItems: "center", gap: 16,
                      color: "#fff", textAlign: "left",
                      transition: "all 0.2s",
                      animation: `slideUp ${0.2 + i * 0.1}s ease`,
                    }}>
                    <div style={{ fontSize: "2.2rem", background: `${course.color}22`, borderRadius: 14, padding: "8px 10px" }}>{course.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 900, fontSize: "1.1rem" }}>{course.title}</div>
                      <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.82rem" }}>{course.desc}</div>
                    </div>
                    <div style={{ background: `${course.color}33`, borderRadius: 10, padding: "6px 10px", textAlign: "center" }}>
                      <div style={{ color: course.color, fontWeight: 900, fontSize: "0.9rem" }}>+{course.xp}</div>
                      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.7rem" }}>XP</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Change profile */}
            <button className="btn" onClick={() => setScreen("profile")}
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "12px", color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", marginTop: "auto" }}>
              Changer de classe
            </button>
          </div>
        )}

        {/* EXERCISE */}
        {screen === "exercise" && currentExercise && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, animation: "slideUp 0.4s ease" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 12 }}>
              <button className="btn" onClick={() => setScreen("home")}
                style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 12, padding: "10px 14px", color: "#fff", fontSize: "1rem" }}>←</button>
              <div style={{ flex: 1 }}>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.8rem" }}>Question {qIndex + 1}/{currentExercise.questions.length}</div>
                <div style={{ color: "#fff", fontWeight: 900, fontSize: "1rem" }}>{currentExercise.title}</div>
              </div>
              <div style={{ color: "#f9ca24", fontWeight: 900 }}>⭐ {score}</div>
            </div>

            {/* Progress */}
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 50, height: 8 }}>
              <div style={{
                width: `${((qIndex) / currentExercise.questions.length) * 100}%`,
                height: "100%", background: "linear-gradient(90deg, #6c5ce7, #a29bfe)",
                borderRadius: 50, transition: "width 0.4s ease",
              }} />
            </div>

            {/* Question card */}
            {(() => {
              const q = currentExercise.questions[qIndex];
              return (
                <div key={qIndex} style={{ animation: "pop 0.35s ease" }}>
                  <div style={{
                    background: "rgba(255,255,255,0.08)", borderRadius: 28, padding: 28,
                    border: "1px solid rgba(255,255,255,0.1)", textAlign: "center", marginBottom: 16,
                  }}>
                    <div style={{ fontSize: "3.5rem", marginBottom: 16 }}>{q.emoji}</div>
                    <p style={{ color: "#fff", fontWeight: 800, fontSize: "1.15rem", lineHeight: 1.4, margin: 0 }}>{q.q}</p>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {q.choices.map((choice, i) => {
                      let bg = "rgba(255,255,255,0.08)";
                      let border = "rgba(255,255,255,0.15)";
                      let scale = 1;
                      if (selected !== null) {
                        if (i === q.answer) { bg = "rgba(46,213,115,0.3)"; border = "#2ed573"; }
                        else if (i === selected && selected !== q.answer) { bg = "rgba(255,71,87,0.3)"; border = "#ff4757"; scale = 0.97; }
                      }
                      return (
                        <button key={i} className="btn choice-btn" onClick={() => handleAnswer(i)}
                          style={{
                            background: bg, border: `2px solid ${border}`, borderRadius: 18,
                            padding: "18px 14px", color: "#fff", fontWeight: 800, fontSize: "1.1rem",
                            transform: `scale(${scale})`, transition: "all 0.25s",
                          }}>
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Streak */}
            {streak >= 2 && (
              <div style={{ textAlign: "center", animation: "pop 0.3s ease" }}>
                <span style={{ background: "rgba(255,107,107,0.2)", border: "1px solid rgba(255,107,107,0.4)", borderRadius: 50, padding: "8px 18px", color: "#ff6b6b", fontWeight: 900 }}>
                  🔥 {streak} en série !
                </span>
              </div>
            )}
          </div>
        )}

        {/* RESULT */}
        {screen === "result" && currentExercise && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, animation: "slideUp 0.4s ease" }}>
            <div style={{ fontSize: "4rem", animation: "bounce 1s ease-in-out infinite" }}>
              {stars === 3 ? "🏆" : stars === 2 ? "🎉" : stars === 1 ? "😊" : "💪"}
            </div>

            <div style={{ textAlign: "center" }}>
              <h2 style={{ color: "#fff", fontWeight: 900, fontSize: "2rem", margin: "0 0 8px" }}>
                {stars === 3 ? "Parfait !" : stars === 2 ? "Bravo !" : stars === 1 ? "Bien joué !" : "Continue !"}
              </h2>
              <div style={{ display: "flex", gap: 4, justifyContent: "center", marginBottom: 8 }}>
                {[0,1,2].map(i => <span key={i} style={{ fontSize: "2rem", opacity: i < stars ? 1 : 0.3 }}>⭐</span>)}
              </div>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.1rem" }}>
                {score}/{currentExercise.questions.length} bonnes réponses
              </p>
            </div>

            <div style={{ background: "rgba(249,202,36,0.1)", border: "2px solid rgba(249,202,36,0.3)", borderRadius: 20, padding: "16px 32px", textAlign: "center" }}>
              <div style={{ color: "#f9ca24", fontWeight: 900, fontSize: "1.5rem" }}>
                +{score * (currentCourse?.xp ? Math.floor(currentCourse.xp / currentExercise.questions.length) : 20)} XP
              </div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem" }}>gagnés !</div>
            </div>

            {/* Answer review */}
            <div style={{ width: "100%", display: "flex", gap: 8, justifyContent: "center" }}>
              {answers.map((a, i) => (
                <div key={i} style={{
                  width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.1rem",
                  background: a ? "rgba(46,213,115,0.2)" : "rgba(255,71,87,0.2)",
                  border: `2px solid ${a ? "#2ed573" : "#ff4757"}`,
                }}>{a ? "✓" : "✗"}</div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, width: "100%" }}>
              <button className="btn" onClick={() => startExercise(currentCourse)}
                style={{ flex: 1, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 18, padding: "16px", color: "#fff", fontWeight: 800, fontSize: "1rem" }}>
                🔄 Rejouer
              </button>
              <button className="btn" onClick={() => setScreen("home")}
                style={{ flex: 1, background: "linear-gradient(135deg, #f9ca24, #f0932b)", border: "none", borderRadius: 18, padding: "16px", color: "#fff", fontWeight: 900, fontSize: "1rem" }}>
                🏠 Accueil
              </button>
            </div>
          </div>
        )}

        {/* BADGES */}
        {screen === "badges" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20, animation: "slideUp 0.4s ease" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 12 }}>
              <button className="btn" onClick={() => setScreen("home")}
                style={{ background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 12, padding: "10px 14px", color: "#fff" }}>←</button>
              <h2 style={{ color: "#fff", fontWeight: 900, fontSize: "1.4rem", margin: 0 }}>🏆 Tes Badges</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {BADGES.map((b, i) => {
                const unlocked = badges.includes(b.id);
                return (
                  <div key={b.id} style={{
                    background: unlocked ? "rgba(249,202,36,0.12)" : "rgba(255,255,255,0.05)",
                    border: `2px solid ${unlocked ? "rgba(249,202,36,0.4)" : "rgba(255,255,255,0.1)"}`,
                    borderRadius: 20, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16,
                    animation: `slideUp ${0.2 + i * 0.08}s ease`,
                  }}>
                    <div style={{ fontSize: "2.5rem", opacity: unlocked ? 1 : 0.2, filter: unlocked ? "none" : "grayscale(1)" }}>{b.icon}</div>
                    <div>
                      <div style={{ color: unlocked ? "#f9ca24" : "rgba(255,255,255,0.4)", fontWeight: 900 }}>{b.label}</div>
                      <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.82rem" }}>{b.desc}</div>
                    </div>
                    {unlocked && <div style={{ marginLeft: "auto", color: "#2ed573", fontWeight: 900 }}>✓</div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
    </>
  );
}
