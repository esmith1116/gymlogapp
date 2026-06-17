"use client";

import { useEffect, useState } from "react";
import type { Workout } from "@/lib/types";

export default function Home() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch tasks: ${res.status}`);
        }
        return res.json();
      })
      .then((data: Workout[]) => {
        setWorkouts(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="page">
      <header className="site-header">
        <span className="brand-name">Gymlog</span>
        <span className="tagline">Track the exercises and log the shreds</span>
      </header>

      <main>
        <section className="hero">
          <h1>Plan your training. Crush your week.</h1>
          <p className="hero-subhead">
            Gymlog keeps every lift, set, and rep in one place so you always
            know what&apos;s next.
          </p>
          <button className="cta-button">Start a Workout</button>
        </section>

        <section className="workouts">
          <h2>This Week&apos;s Workouts</h2>
          {loading && <p>Loading tasks…</p>}
          {error && <p>Error: {error}</p>}
          <div className="workout-grid">
            {workouts.map((workout) => (
              <article
                key={`${workout.date}-${workout.exercise}`}
                className="workout-card"
              >
                <div className="workout-card-header">
                  <h3>{workout.exercise}</h3>
                  <span
                    className={`category-pill category-${workout.category.replace(
                      " ",
                      "-"
                    )}`}
                  >
                    {workout.category}
                  </span>
                </div>
                <p className="workout-date">{workout.date}</p>
                <ul className="workout-details">
                  <li>
                    <strong>Sets:</strong> {workout.sets}
                  </li>
                  <li>
                    <strong>Reps/Duration:</strong> {workout.repsOrDuration}
                  </li>
                  <li>
                    <strong>Weight:</strong> {workout.weight}
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Gymlog. All rights reserved.</p>
      </footer>
    </div>
  );
}
