import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950">
      <header className="max-w-5xl mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-xl font-bold text-white">GermanMeister</div>
        <div className="flex gap-4">
          <Link
            href="/login"
            className="text-slate-400 hover:text-white transition text-sm px-4 py-2"
          >
            Einloggen
          </Link>
          <Link
            href="/register"
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-xl transition"
          >
            Kostenlos starten
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-20 text-center">
        <div className="inline-block bg-amber-500/10 text-amber-400 border border-amber-500/20 text-sm px-4 py-1.5 rounded-full mb-6">
          OSD B1 Exam Vorbereitung
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl mx-auto">
          Lerne Deutsch fuer das{" "}
          <span className="text-indigo-400">OSD B1 Examen</span>
          <br />wie ein Einheimischer
        </h1>

        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Spaced Repetition Vokabeltraining, KI-gestuetztes Schreibfeedback,
          Konversationsuebungen mit Tutor Klaus — alles was du fuer B1 brauchst.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/register"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-xl transition text-lg"
          >
            Kostenlos starten
          </Link>
          <Link
            href="/login"
            className="border border-slate-600 hover:border-slate-500 text-slate-300 font-semibold px-8 py-4 rounded-xl transition text-lg"
          >
            Ich habe schon ein Konto
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mt-20">
          <FeatureCard
            icon="📚"
            title="Vokabel Trainer"
            description="2000+ OSD B1 Woerter mit Spaced Repetition. Automatisch justiert fuer dein Lerntempo."
          />
          <FeatureCard
            icon="✍️"
            title="KI Schreibfeedback"
            description="Schreibe auf Deutsch und erhalte detaillierte Analyse zu Grammatik, Inhalt und Register."
          />
          <FeatureCard
            icon="💬"
            title="Tutor Klaus"
            description="Sprich taeglich 5 Minuten mit KI-Tutor Klaus. B1 Themen, natuerliche Konversation."
          />
        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-10 text-center text-slate-600 text-sm">
        <p>GermanMeister — OSD B1 German Learning Platform</p>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string
  title: string
  description: string
}) {
  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-2xl p-6">
      <div className="text-2xl mb-3">{icon}</div>
      <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  )
}