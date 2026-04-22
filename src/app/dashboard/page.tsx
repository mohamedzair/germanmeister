import { redirect } from "next/navigation"
import { createClient } from "@/utils/supabase/server"
import Link from "next/link"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const displayName = user.email?.split("@")[0] ?? "Lerner"

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">
            Guten Tag, {displayName}
          </h1>
          <p className="text-slate-400 mt-1">
            Dein GermanMeister Dashboard &mdash; weiter geht&apos;s!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <DashboardCard
            title="Vokabel Trainer"
            description="Lerne OSD B1 Vokabeln mit Spaced Repetition"
            href="/vocab"
            icon="📚"
          />
          <DashboardCard
            title="Schreiben"
            description="Schreibe auf Deutsch und erhalte AI Feedback"
            href="/writing"
            icon="✍️"
          />
          <DashboardCard
            title="Klaus der Tutor"
            description="Sprich mit KI-Tutor Klaus auf Deutsch"
            href="/chat"
            icon="💬"
          />
          <DashboardCard
            title="Hoeren"
            description="Uebe dein Hoerverstaendnis"
            href="/listening"
            icon="🎧"
          />
          <DashboardCard
            title="Mein Fortschritt"
            description="Sieh deine Statistiken und Verbesserungen"
            href="/progress"
            icon="📊"
          />
          <DashboardCard
            title="Probeexamen"
            description="Vollstaendige OSD B1 Probeexamen (Pro)"
            href="/exam"
            icon="🎯"
            pro
          />
        </div>

        <div className="mt-10 flex justify-end">
          <form action={async () => {
            "use server"
            const supabase = await createClient()
            await supabase.auth.signOut()
            redirect("/login")
          }}>
            <button className="text-sm text-slate-500 hover:text-slate-300 transition">
              Ausloggen
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

function DashboardCard({
  title,
  description,
  href,
  icon,
  pro,
}: {
  title: string
  description: string
  href: string
  icon: string
  pro?: boolean
}) {
  return (
    <Link
      href={href}
      className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:border-indigo-500/50 hover:bg-slate-800/80 transition-all"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition">
          {title}
        </h3>
        {pro && (
          <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full">
            Pro
          </span>
        )}
      </div>
      <p className="text-slate-400 text-sm mt-1">{description}</p>
    </Link>
  )
}