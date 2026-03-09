import { useState } from "react";

const workouts = {
  A: {
    label: "Tag A – Mobilität & Rumpf",
    emoji: "🌅",
    color: "#FF6B35",
    exercises: [
      { name: "Aufwärmen: Arm- & Hüftkreisen", dauer: "2 Min", reps: null, beschreibung: "Locker die Arme und Hüfte in großen Kreisen schwingen – langsam starten." },
      { name: "Katze-Kuh (Cat-Cow)", dauer: null, reps: "10 Wdh.", beschreibung: "Auf allen Vieren: Rücken abwechselnd rund machen und durchdrücken. Langsam atmen." },
      { name: "Kindshaltung (Child's Pose)", dauer: "30 Sek", reps: null, beschreibung: "Gesäß zu den Fersen, Arme nach vorne strecken, tief in den Rücken atmen." },
      { name: "Liegestütze (angepasst)", dauer: null, reps: "3 × 8", beschreibung: "Knie auf dem Boden erlaubt! Körper gerade halten, Bauch anspannen." },
      { name: "Plank (Unterarmstütz)", dauer: "3 × 20 Sek", reps: null, beschreibung: "Unterarme und Zehenspitzen, Körper wie ein Brett – Gesäß nicht heben!" },
      { name: "Hüftöffner (Lunge Stretch)", dauer: "je 30 Sek", reps: null, beschreibung: "Ausfallschritt, hinteres Knie am Boden, Hüfte nach vorne drücken. Beide Seiten." },
      { name: "Auslockern: Schulterkreisen + tiefes Atmen", dauer: "2 Min", reps: null, beschreibung: "Langsam die Schultern kreisen, tief durch die Nase ein- und ausatmen." },
    ]
  },
  B: {
    label: "Tag B – Kraft & Stabilität",
    emoji: "💪",
    color: "#2D6A4F",
    exercises: [
      { name: "Aufwärmen: Hampelmann", dauer: "2 Min", reps: null, beschreibung: "Klassischer Jumping Jack – leicht anfangen, Tempo langsam steigern." },
      { name: "Kniebeugen (bodyweight)", dauer: null, reps: "3 × 12", beschreibung: "Füße schulterbreit, Knie in Richtung Zehen, Rücken gerade. Langsam und kontrolliert." },
      { name: "Glute Bridge (Brücke)", dauer: null, reps: "3 × 12", beschreibung: "Rückenlage, Füße aufgestellt, Gesäß heben und 2 Sek halten. Super für den unteren Rücken!" },
      { name: "Schulter-Tapping im Stütz", dauer: null, reps: "3 × 10", beschreibung: "Hoher Liegestütz-Position: abwechselnd eine Hand zur gegenüberliegenden Schulter tippen." },
      { name: "Superman", dauer: null, reps: "3 × 10", beschreibung: "Bauchlage: Arme und Beine gleichzeitig heben, 2 Sek halten. Stärkt den Rücken." },
      { name: "Seitlicher Ausfallschritt", dauer: null, reps: "je 10 Wdh.", beschreibung: "Einen großen Schritt zur Seite machen, in die Hocke gehen, zurück. Beide Seiten." },
      { name: "Cooldown: Oberschenkel-Dehnung", dauer: "je 30 Sek", reps: null, beschreibung: "Im Stehen ein Bein anwinkeln und hinten halten. Gleichgewicht trainieren!" },
    ]
  },
  C: {
    label: "Tag C – Ausdauer & Balance",
    emoji: "⚡",
    color: "#5C4DB1",
    exercises: [
      { name: "Aufwärmen: Marschieren auf der Stelle", dauer: "2 Min", reps: null, beschreibung: "Knie hochziehen, Arme mitschwingen – Tempo langsam steigern." },
      { name: "Step-Touches (seitlich)", dauer: "3 × 1 Min", reps: null, beschreibung: "Rhythmisch seitlich hin und her – gut für die Koordination und den Kreislauf." },
      { name: "Einbeinstand", dauer: "je 30 Sek", reps: null, beschreibung: "Auf einem Bein stehen, Arme seitlich. Fortgeschritten: Augen schließen!" },
      { name: "Treppe / Knieheben", dauer: "2 × 1 Min", reps: null, beschreibung: "Knie im Stehen abwechselnd hochziehen, zügiges Tempo. Treppe = Bonus!" },
      { name: "Yoga: Krieger I & II", dauer: "je 30 Sek", reps: null, beschreibung: "Tiefer Ausfallschritt, Arme über den Kopf (I) oder seitlich (II). Kräftigt und dehnt." },
      { name: "Liegestütze – langsam (5 Sek runter)", dauer: null, reps: "2 × 6", beschreibung: "Ganz langsam absenken (5 Sek), normal hochdrücken. Intensiver als normale Liegestütze!" },
      { name: "Cooldown: Vorwärtsbeuge stehend", dauer: "1 Min", reps: null, beschreibung: "Leicht gebeugte Knie, Oberkörper hängen lassen. Rücken und Beine entspannen." },
    ]
  }
};

const tips = [
  "Trinke direkt nach dem Aufstehen ein Glas Wasser – vor dem Training.",
  "Atme bei Anstrengung aus, nicht die Luft anhalten!",
  "Langsam & sauber schlägt schnell & schlampig – immer.",
  "Hör auf deinen Körper: leichter Muskelkater ist ok, Schmerzen nicht.",
  "Nach 4–6 Wochen kannst du die Wiederholungen langsam steigern.",
];

export default function App() {
  const [activeDay, setActiveDay] = useState("A");
  const [checked, setChecked] = useState({});
  const [tipIdx] = useState(Math.floor(Math.random() * tips.length));

  const workout = workouts[activeDay];
  const toggleCheck = (i) => setChecked(prev => ({ ...prev, [`${activeDay}-${i}`]: !prev[`${activeDay}-${i}`] }));
  const doneCount = workout.exercises.filter((_, i) => checked[`${activeDay}-${i}`]).length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "24px 16px",
      color: "#fff"
    }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: "#88aacc", textTransform: "uppercase", marginBottom: 6 }}>Dein Morgenprogramm</div>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: "bold", letterSpacing: -1 }}>
          Fit in den Tag <span style={{ fontSize: 28 }}>☀️</span>
        </h1>
        <div style={{ fontSize: 13, color: "#7799bb", marginTop: 6 }}>20–30 Min · Kein Equipment · 3 abwechselnde Tage</div>
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 24 }}>
        {Object.entries(workouts).map(([key, w]) => (
          <button key={key} onClick={() => { setActiveDay(key); setChecked({}); }} style={{
            padding: "10px 22px",
            borderRadius: 50,
            border: "2px solid",
            borderColor: activeDay === key ? w.color : "rgba(255,255,255,0.15)",
            background: activeDay === key ? w.color : "rgba(255,255,255,0.05)",
            color: "#fff",
            fontFamily: "inherit",
            fontSize: 15,
            fontWeight: activeDay === key ? "bold" : "normal",
            cursor: "pointer",
            transition: "all 0.2s",
          }}>
            {w.emoji} Tag {key}
          </button>
        ))}
      </div>

      <div style={{
        maxWidth: 540,
        margin: "0 auto",
        background: "rgba(255,255,255,0.05)",
        borderRadius: 20,
        border: "1px solid rgba(255,255,255,0.1)",
        overflow: "hidden",
        backdropFilter: "blur(10px)",
      }}>
        <div style={{ background: workout.color, padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", opacity: 0.85 }}>Tag {activeDay}</div>
            <div style={{ fontSize: 20, fontWeight: "bold", marginTop: 2 }}>{workout.label}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 28, fontWeight: "bold" }}>{doneCount}/{workout.exercises.length}</div>
            <div style={{ fontSize: 11, opacity: 0.85 }}>erledigt</div>
          </div>
        </div>

        <div style={{ height: 4, background: "rgba(0,0,0,0.3)" }}>
          <div style={{ height: "100%", width: `${(doneCount / workout.exercises.length) * 100}%`, background: workout.color, transition: "width 0.4s ease" }} />
        </div>

        <div style={{ padding: "12px 16px" }}>
          {workout.exercises.map((ex, i) => {
            const done = checked[`${activeDay}-${i}`];
            return (
              <div key={i} onClick={() => toggleCheck(i)} style={{
                display: "flex", gap: 14, alignItems: "flex-start",
                padding: "14px 12px",
                borderRadius: 12,
                marginBottom: 6,
                cursor: "pointer",
                background: done ? `${workout.color}22` : "rgba(255,255,255,0.03)",
                border: `1px solid ${done ? workout.color + "55" : "transparent"}`,
                transition: "all 0.2s",
                opacity: done ? 0.7 : 1,
              }}>
                <div style={{
                  width: 24, height: 24, minWidth: 24,
                  borderRadius: 6,
                  border: `2px solid ${done ? workout.color : "rgba(255,255,255,0.3)"}`,
                  background: done ? workout.color : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginTop: 2, fontSize: 14,
                }}>
                  {done && "✓"}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 4 }}>
                    <div style={{ fontWeight: "bold", fontSize: 15, textDecoration: done ? "line-through" : "none", color: done ? "#aaa" : "#fff" }}>
                      {ex.name}
                    </div>
                    <div style={{
                      fontSize: 12, fontWeight: "bold",
                      background: workout.color + "33",
                      color: workout.color,
                      padding: "2px 10px", borderRadius: 20,
                      border: `1px solid ${workout.color}55`,
                    }}>
                      {ex.reps || ex.dauer}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: "#99b5cc", marginTop: 4, lineHeight: 1.5 }}>
                    {ex.beschreibung}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {doneCount === workout.exercises.length && (
          <div style={{ margin: "0 16px 16px", padding: "14px", background: `${workout.color}33`, borderRadius: 12, textAlign: "center", border: `1px solid ${workout.color}66` }}>
            <div style={{ fontSize: 24 }}>🎉</div>
            <div style={{ fontWeight: "bold", color: workout.color }}>Training abgeschlossen!</div>
            <div style={{ fontSize: 13, color: "#aaa", marginTop: 4 }}>Morgen: Tag {activeDay === "A" ? "B" : activeDay === "B" ? "C" : "A"}</div>
          </div>
        )}
      </div>

      <div style={{
        maxWidth: 540, margin: "20px auto 0",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 14, padding: "14px 18px",
        display: "flex", gap: 12, alignItems: "flex-start",
      }}>
        <span style={{ fontSize: 20 }}>💡</span>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 2, color: "#88aacc", textTransform: "uppercase", marginBottom: 4 }}>Tipp</div>
          <div style={{ fontSize: 14, color: "#ccdde8", lineHeight: 1.6 }}>{tips[tipIdx]}</div>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "#446677" }}>
        Übungen antippen zum Abhaken ✓
      </div>
    </div>
  );
}
