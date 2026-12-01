import { Drum, Piano, Headphones, Trophy, Music, Guitar, GraduationCap, Ear, BookOpen, Blocks } from "lucide-react";
import { StarCounter } from "@/components/music/StarCounter";
import { ModuleCard } from "@/components/music/ModuleCard";
import { useGameProgress } from "@/hooks/useGameProgress";

const Index = () => {
  const { progress } = useGameProgress();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/10 px-4 pt-24 pb-6">
      {/* Header */}
      <header className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="animate-float rounded-2xl bg-primary p-3 shadow-lg">
              <Music size={32} className="text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-fredoka text-2xl font-bold text-foreground md:text-3xl">Musikskolan</h1>
              <p className="text-sm text-muted-foreground">Skapa din egen musik! 🎵</p>
            </div>
          </div>
          <StarCounter count={progress.stars} />
        </div>
      </header>

      {/* Main navigation */}
      <main className="mx-auto mt-8 max-w-2xl">
        <div className="mb-6 text-center">
          <p className="font-fredoka text-xl text-foreground">Vad vill du göra idag?</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <ModuleCard
            to="/drum-room"
            icon={Drum}
            title="Trumrummet"
            description="Skapa coola beats!"
            color="drum-red"
            delay={0}
          />
          <ModuleCard
            to="/piano-park"
            icon={Piano}
            title="Pianoparken"
            description="Spela melodier!"
            color="melody-green"
            delay={100}
          />
          <ModuleCard
            to="/mixer-studio"
            icon={Headphones}
            title="Mixerstudion"
            description="Mixa din musik!"
            color="effects-blue"
            delay={200}
          />
          <ModuleCard
            to="/guitar-glade"
            icon={Guitar}
            title="Gitarrgläntan"
            description="Enkelt och roligt!"
            color="bass-yellow"
            delay={300}
          />
          <ModuleCard
            to="/latbyggare"
            icon={Blocks}
            title="Låtbyggaren"
            description="Bygg en hel låt!"
            color="cyan-accent"
            delay={350}
          />
          <ModuleCard
            to="/my-room"
            icon={Trophy}
            title="Mitt Rum"
            description="Dina låtar & märken"
            color="pink-accent"
            delay={400}
          />
        </div>

        {/* Learning section */}
        <p className="mb-4 mt-8 text-center font-fredoka text-xl text-foreground">…eller lär dig mer om musik 🎓</p>
        <div className="grid grid-cols-3 gap-3">
          <ModuleCard to="/lektioner" icon={GraduationCap} title="Dagens lektion" description="Lite varje dag!" color="orange-accent" />
          <ModuleCard to="/noter" icon={BookOpen} title="Notskolan" description="Läs riktiga noter!" color="primary" delay={50} />
          <ModuleCard to="/gehor" icon={Ear} title="Gehörslabbet" description="Träna dina öron!" color="cyan-accent" delay={100} />
        </div>

        {/* Recent badges */}
        {progress.badges.length > 0 && (
          <div className="mt-8 rounded-2xl bg-card p-4 shadow-lg">
            <h2 className="mb-3 font-fredoka text-lg font-bold text-foreground">Senaste märken 🏆</h2>
            <div className="flex flex-wrap gap-3">
              {progress.badges.slice(-3).map((badge) => (
                <div key={badge.id} className="flex items-center gap-2 rounded-xl bg-secondary/30 px-3 py-2">
                  <span className="text-2xl">{badge.icon}</span>
                  <span className="font-semibold text-foreground">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mx-auto mt-12 max-w-2xl pb-6 text-center">
        <p className="text-sm text-muted-foreground">
          Skapat av <span className="font-semibold text-foreground">Magnus Froste</span> · {" "}
          <a 
            href="https://github.com/magnusfroste" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Open Source på GitHub
          </a>
        </p>
      </footer>

      {/* Decorative elements */}
      <div className="fixed -bottom-20 -left-20 h-40 w-40 rounded-full bg-drum/20 blur-3xl" />
      <div className="fixed -bottom-20 -right-20 h-40 w-40 rounded-full bg-melody/20 blur-3xl" />
    </div>
  );
};

export default Index;
