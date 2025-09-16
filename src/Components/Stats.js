import React, { useEffect, useState } from "react";

function Stats() {
  // Initial states for all counters
  const [years, setYears] = useState(0);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [team, setTeam] = useState(0);

  useEffect(() => {
    const animateCounter = (setter, target, speed = 20) => {
      let count = 0;
      const increment = target / 200; // steps (200 smoother, smaller = faster)

      const update = () => {
        count += increment;
        if (count < target) {
          setter(Math.ceil(count));
          requestAnimationFrame(update);
        } else {
          setter(target);
        }
      };

      update();
    };

    animateCounter(setYears, 14);
    animateCounter(setProjects, 700);
    animateCounter(setClients, 500);
    animateCounter(setTeam, 20);
  }, []);

  return (
    <section className="stats-section">
      <table>
        <tbody>
          <tr>
            <td className="border-right">
              <h1>{years}+</h1>
              <p>Years Experience</p>
            </td>
            <td className="border-right">
              <h1>{projects}+</h1>
              <p>Completed Projects</p>
            </td>
            <td></td>
          </tr>
          <tr className="top-border">
            <td className="border-right"></td>
            <td className="border-right">
              <h1>{clients}+</h1>
              <p>Happy Clients</p>
            </td>
            <td>
              <h1>{team}+</h1>
              <p>Team Strength</p>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

export default Stats;
