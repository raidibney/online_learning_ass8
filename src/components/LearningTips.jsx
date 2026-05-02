// src/components/LearningTips.jsx
export default function LearningTips() {
  const tips = [
    { title: "Active Recall", desc: "Test yourself frequently instead of just re-reading notes.", icon: "🧠" },
    { title: "Pomodoro Technique", desc: "Study for 25 minutes, then take a 5-minute break.", icon: "⏱️" },
    { title: "Project-Based Learning", desc: "Build real things while you learn to cement your skills.", icon: "💻" }
  ];

  return (
    <section className="bg-blue-50 py-16 px-6 rounded-3xl mx-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Master Your Learning 🚀</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-blue-100">
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{tip.title}</h3>
              <p className="text-gray-600 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}