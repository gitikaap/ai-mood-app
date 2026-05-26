import React from "react";

export default function App() {
  const questions = [
    {
      key: "energy",
      title: "How is your energy today?",
      options: ["Low", "Balanced", "High"],
    },

    {
      key: "emotion",
      title: "What emotion fits you most right now?",
      options: [
        "Happy",
        "Calm",
        "Sad",
        "Anxious",
        "Angry",
        "Lonely",
        "Excited",
      ],
    },

    {
      key: "social",
      title: "How social do you feel?",
      options: ["Alone", "Selective", "Social"],
    },

    {
      key: "sleep",
      title: "How was your sleep?",
      options: ["Bad", "Average", "Good"],
    },

    {
      key: "stress",
      title: "What’s your stress level?",
      options: ["Low", "Medium", "High"],
    },

    {
      key: "productivity",
      title: "How productive do you feel?",
      options: ["Lazy", "Focused", "Motivated", "Burnt Out"],
    },
  ];

  const [answers, setAnswers] = React.useState({
    energy: "",
    emotion: "",
    social: "",
    sleep: "",
    stress: "",
    productivity: "",
  });

  const [journalText, setJournalText] = React.useState("");

  const [result, setResult] = React.useState(null);

  const handleSelect = (key, value) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const analyzeMood = () => {
    let energyWord = "";
    let emotionWord = "";
    let socialWord = "";
    let sleepWord = "";
    let stressWord = "";
    let productivityWord = "";

    // ENERGY

    switch (answers.energy) {
      case "High":
        energyWord = "Energetic";
        break;

      case "Balanced":
        energyWord = "Balanced";
        break;

      case "Low":
        energyWord = "Quiet";
        break;

      default:
        energyWord = "Undefined";
    }

    // EMOTION

    switch (answers.emotion) {
      case "Happy":
        emotionWord = "Dreamer";
        break;

      case "Calm":
        emotionWord = "Mind";
        break;

      case "Sad":
        emotionWord = "Soul";
        break;

      case "Anxious":
        emotionWord = "Thinker";
        break;

      case "Angry":
        emotionWord = "Storm";
        break;

      case "Lonely":
        emotionWord = "Wanderer";
        break;

      case "Excited":
        emotionWord = "Explorer";
        break;

      default:
        emotionWord = "Spirit";
    }

    // SOCIAL

    switch (answers.social) {
      case "Alone":
        socialWord = "Introvert";
        break;

      case "Selective":
        socialWord = "Observer";
        break;

      case "Social":
        socialWord = "Connector";
        break;

      default:
        socialWord = "Human";
    }

    // SLEEP

    switch (answers.sleep) {
      case "Bad":
        sleepWord = "Sleepy";
        break;

      case "Average":
        sleepWord = "Recovering";
        break;

      case "Good":
        sleepWord = "Recharged";
        break;

      default:
        sleepWord = "Awake";
    }

    // STRESS

    switch (answers.stress) {
      case "Low":
        stressWord = "Peaceful";
        break;

      case "Medium":
        stressWord = "Managing";
        break;

      case "High":
        stressWord = "Overloaded";
        break;

      default:
        stressWord = "Existing";
    }

    // PRODUCTIVITY

    switch (answers.productivity) {
      case "Lazy":
        productivityWord = "Slow";
        break;

      case "Focused":
        productivityWord = "Focused";
        break;

      case "Motivated":
        productivityWord = "Driven";
        break;

      case "Burnt Out":
        productivityWord = "Exhausted";
        break;

      default:
        productivityWord = "Flowing";
    }

    // FINAL GENERATED MOOD

    const mood = `
      ${stressWord}
      ${energyWord}
      ${socialWord}
      ${emotionWord}
      ${sleepWord}
      ${productivityWord}
    `.replace(/\s+/g, " ").trim();

    // COMPLETE RESULT PACKAGE

    const resultPackages = [
      {
        color: "#FFD166",
        emoji: "✨",
        music: "Happy pop playlist",
        quote: "Your energy feels bright and magnetic today.",
        selfCare:
          "Celebrate small moments and enjoy your confidence.",
        socialAdvice:
          "Your vibe attracts meaningful connections.",
        journal:
          "What has been making you feel happiest lately?",
        recommendations: [
          "Try something creative",
          "Capture memories today",
          "Go outside and enjoy the moment",
        ],
      },

      {
        color: "#7B9ACC",
        emoji: "☁️",
        music: "Soft emotional playlist",
        quote:
          "Your emotions need gentleness and softness today.",
        selfCare:
          "Rest properly and avoid emotional burnout.",
        socialAdvice:
          "Protect your emotional space carefully.",
        journal:
          "What emotions have been hardest to process?",
        recommendations: [
          "Drink water",
          "Listen to calming music",
          "Take things slowly today",
        ],
      },

      {
        color: "#95D5B2",
        emoji: "🌸",
        music: "Lo-fi chill beats",
        quote:
          "You feel emotionally grounded and calm today.",
        selfCare:
          "Maintain your balance and peaceful energy.",
        socialAdvice:
          "Spend time with emotionally safe people.",
        journal:
          "What has been bringing you peace lately?",
        recommendations: [
          "Go on a peaceful walk",
          "Read something inspiring",
          "Enjoy a slow productive day",
        ],
      },

      {
        color: "#F4A261",
        emoji: "⚡",
        music: "Ambient calming sounds",
        quote:
          "Your mind feels overstimulated and overwhelmed.",
        selfCare:
          "Slow down and avoid overstimulation today.",
        socialAdvice:
          "Take space from emotionally draining situations.",
        journal:
          "What thoughts keep repeating in your mind?",
        recommendations: [
          "Deep breathing",
          "Reduce screen time",
          "Take a short walk",
        ],
      },

      {
        color: "#E63946",
        emoji: "🔥",
        music: "Intense focus playlist",
        quote:
          "Your emotions feel intense and powerful today.",
        selfCare:
          "Release emotional pressure in healthy ways.",
        socialAdvice:
          "Avoid unnecessary arguments today.",
        journal:
          "What has been frustrating you lately?",
        recommendations: [
          "Exercise",
          "Journal your anger",
          "Take deep breaths",
        ],
      },

      {
        color: "#9D89B3",
        emoji: "🌙",
        music: "Soft emotional songs",
        quote:
          "You are in a quiet emotional healing phase.",
        selfCare:
          "Give yourself softness and emotional patience.",
        socialAdvice:
          "Reconnect with people who feel comforting.",
        journal:
          "What kind of connection are you craving?",
        recommendations: [
          "Watch comforting movies",
          "Call someone you trust",
          "Rest emotionally",
        ],
      },

      {
        color: "#FFB703",
        emoji: "🚀",
        music: "Hype playlist",
        quote:
          "Your excitement feels adventurous and electric.",
        selfCare:
          "Use your energy in exciting productive ways.",
        socialAdvice:
          "Your enthusiasm inspires other people.",
        journal:
          "What exciting thing are you looking forward to?",
        recommendations: [
          "Start a new project",
          "Go out somewhere fun",
          "Use your motivation wisely",
        ],
      },
    ];

    // RANDOM PACKAGE

    const selectedPackage =
      resultPackages[
        Math.floor(Math.random() * resultPackages.length)
      ];

    setResult({
      mood,
      aura: selectedPackage.color,
      emoji: selectedPackage.emoji,
      music: selectedPackage.music,
      quote: selectedPackage.quote,
      selfCare: selectedPackage.selfCare,
      socialAdvice: selectedPackage.socialAdvice,
      journal: selectedPackage.journal,
      recommendations:
        selectedPackage.recommendations,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            AI Mood Analysis
          </h1>

          <p className="text-gray-500 text-lg">
            Every choice creates a unique emotional profile ✨
          </p>
        </div>

        <div className="space-y-8">

          {questions.map((question) => (
            <div
              key={question.key}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
            >
              <h2 className="text-2xl font-semibold text-gray-700 mb-5">
                {question.title}
              </h2>

              <div className="flex flex-wrap gap-4">
                {question.options.map((option) => {
                  const selected =
                    answers[question.key] === option;

                  return (
                    <button
                      key={option}
                      onClick={() =>
                        handleSelect(question.key, option)
                      }
                      className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                        selected
                          ? "bg-black text-white scale-105 shadow-lg"
                          : "bg-white border border-gray-300 text-gray-700 hover:shadow-md"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-700 mb-5">
              Mood Journal
            </h2>

            <textarea
              value={journalText}
              onChange={(e) =>
                setJournalText(e.target.value)
              }
              placeholder="How are you feeling today?"
              className="w-full h-40 rounded-2xl border border-gray-300 p-4 outline-none focus:ring-2 focus:ring-pink-300 resize-none"
            />
          </div>

        </div>

        <div className="text-center mt-10">
          <button
            onClick={analyzeMood}
            disabled={Object.values(answers).some(
              (a) => !a
            )}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-10 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:scale-105 transition-transform disabled:opacity-50"
          >
            Analyze My Mood
          </button>
        </div>

        {result && (
          <div
            className="mt-14 rounded-3xl p-10 shadow-2xl text-white"
            style={{ backgroundColor: result.aura }}
          >

            <div className="text-center">

              <div className="text-7xl mb-4">
                {result.emoji}
              </div>

              <h2 className="text-4xl font-bold mb-4">
                {result.mood}
              </h2>

              <p className="text-xl mb-8">
                {result.quote}
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-2xl font-semibold mb-4">
                  🎵 Mood Music
                </h3>

                <p>{result.music}</p>
              </div>

              <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-2xl font-semibold mb-4">
                  🧘 Self Care
                </h3>

                <p>{result.selfCare}</p>
              </div>

              <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-2xl font-semibold mb-4">
                  🤝 Social Advice
                </h3>

                <p>{result.socialAdvice}</p>
              </div>

              <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-2xl font-semibold mb-4">
                  📖 Journal Prompt
                </h3>

                <p>{result.journal}</p>
              </div>

              <div className="md:col-span-2 bg-white/20 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-2xl font-semibold mb-4">
                  🌟 Recommendations
                </h3>

                <ul className="space-y-2">
                  {result.recommendations.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

            </div>

            {journalText && (
              <div className="mt-8 bg-white/20 rounded-2xl p-6">
                <h3 className="text-2xl font-semibold mb-4">
                  📝 Your Mood Journal
                </h3>

                <p className="leading-relaxed">
                  {journalText}
                </p>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}