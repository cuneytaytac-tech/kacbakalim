{\rtf1\ansi\ansicpg1254\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;\red255\green255\blue255;}
{\*\expandedcolortbl;;\cssrgb\c100000\c100000\c100000;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs24 \cf0 \expnd0\expndtw0\kerning0
// -------------------------\
// Sesleri y\'fckle\
// -------------------------\
const sounds = \{\
   ambience: new Audio('sounds/ambient_loop.mp3'),\
   unlock: new Audio('sounds/unlock.mp3'),\
   error: new Audio('sounds/error.mp3'),\
   pageflip: new Audio('sounds/pageflip.mp3'),\
   doorOpen: new Audio('sounds/door_open.mp3'),\
   glow: new Audio('sounds/glow.mp3')\
\};\
\
// Arka plan m\'fczi\uc0\u287 ini d\'f6ng\'fcye al\
sounds.ambience.loop = true;\
\
// -------------------------\
// Oyun de\uc0\u287 i\u351 kenleri\
// -------------------------\
let currentStep = 0;\
const totalSteps = 5; // \'d6rnek: 5 ad\uc0\u305 ml\u305 k ka\'e7\u305 \u351 \
\
// -------------------------\
// DOM elementleri\
// -------------------------\
const startBtn = document.getElementById('startGame');\
const stepContainer = document.getElementById('stepContainer');\
const inputAnswer = document.getElementById('inputAnswer');\
const submitBtn = document.getElementById('submitAnswer');\
const messageBox = document.getElementById('messageBox');\
const adminBtn = document.getElementById('adminPanel');\
\
// -------------------------\
// Ad\uc0\u305 mlar ve cevaplar\
// -------------------------\
const steps = [\
   \{\
       text: "Gizemli matematik\'e7i defterinde ilk bulmaca: 2 + 2 * 2 = ?",\
       answer: "6"\
   \},\
   \{\
       text: "\uc0\u304 kinci bulmaca: 12 \'f7 4 + 3 = ?",\
       answer: "6"\
   \},\
   \{\
       text: "\'dc\'e7\'fcnc\'fc bulmaca: 5 * 3 - 4 = ?",\
       answer: "11"\
   \},\
   \{\
       text: "D\'f6rd\'fcnc\'fc bulmaca: 9 - 3 * 2 = ?",\
       answer: "3"\
   \},\
   \{\
       text: "Son bulmaca: (7 + 1) \'f7 2 = ?",\
       answer: "4"\
   \}\
];\
\
// -------------------------\
// Oyun Ba\uc0\u351 lat\
// -------------------------\
startBtn.addEventListener('click', () => \{\
   sounds.ambience.play();\
   startBtn.style.display = 'none';\
   stepContainer.style.display = 'block';\
   showStep();\
\});\
\
// -------------------------\
// Ad\uc0\u305 m\u305  g\'f6ster\
// -------------------------\
function showStep() \{\
   if (currentStep >= totalSteps) \{\
       messageBox.textContent = "Tebrikler! Ka\'e7\uc0\u305 \u351  tamamland\u305 !";\
       sounds.doorOpen.play();\
       stepContainer.style.display = 'none';\
       return;\
   \}\
   const step = steps[currentStep];\
   messageBox.textContent = step.text;\
   inputAnswer.value = '';\
   inputAnswer.focus();\
   sounds.pageflip.play();\
\}\
\
// -------------------------\
// Cevap g\'f6nder\
// -------------------------\
submitBtn.addEventListener('click', () => \{\
   const userAnswer = inputAnswer.value.trim();\
   const correctAnswer = steps[currentStep].answer;\
\
   if (userAnswer === correctAnswer) \{\
       sounds.unlock.play();\
       messageBox.textContent = "Do\uc0\u287 ru! Sonraki ad\u305 ma ge\'e7iliyor...";\
       currentStep++;\
       setTimeout(showStep, 1500); // 1.5 saniye sonra sonraki ad\uc0\u305 m\
   \} else \{\
       sounds.error.play();\
       messageBox.textContent = "Yanl\uc0\u305 \u351  cevap! Tekrar dene.";\
       inputAnswer.value = '';\
       inputAnswer.focus();\
   \}\
\});\
\
// -------------------------\
// Admin Paneli\
// -------------------------\
adminBtn.addEventListener('click', () => \{\
   alert(`Admin Paneli:\\n\uc0\u350 u anki ad\u305 m: $\{currentStep + 1\} / $\{totalSteps\}`);\
\});\
\
// -------------------------\
// Enter tu\uc0\u351 u ile g\'f6nderim\
// -------------------------\
inputAnswer.addEventListener('keyup', (e) => \{\
   if (e.key === "Enter") submitBtn.click();\
\});}