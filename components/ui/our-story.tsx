import { LearningPhilosophy } from "./learning-philosophy";
import { StoryFilm } from "./story-film";
import s from "./our-story.module.css";

// Pexels source clips: planning 3195652 (Pressmaster), analysis 8344130 (Pavel Danilyuk),
// prototype 7989677 and review 7989689 (Mikhail Nilov). Posters are frames from the same clips.
export function OurStory() {
  return <section id="our-story" className={s.story} aria-labelledby="story-title">
    <div className={s.spread}>
      <header className={s.intro}>
        <p className={s.kicker}><span className={s.mark} aria-hidden="true" />Inside Redwood / Our Story</p>
        <h2 id="story-title">The world is changing.<br />Education should too.</h2>
        <p>We built Redwood around a question. If you started with the work someone wants to do, how would you teach them?</p>
      </header>

      <StoryFilm clip="planning" className={s.planning} name="Planning a project"
        description="A woman maps out ideas with sticky notes on a glass wall."
        label="Our mission" caption="Make human potential limitless." />
      <StoryFilm clip="prototype" className={s.prototype} name="Working through a build"
        description="Two developers concentrate on their work at a shared desk." />
      <StoryFilm clip="analysis" className={s.analysis} name="Reading the evidence"
        description="An analyst makes notes alongside printed data charts." />
      <StoryFilm clip="review" className={s.review} name="Reviewing code together"
        description="Two programmers trace through a problem on their monitors."
        label="Our vision" caption="Build people who build the future." />

      <div className={s.origin}>
        <p className={s.kicker}>Why we exist</p>
        <h3>Good questions deserve a place to go.</h3>
        <p>Open a sales report and two people might see different things. One spots a dip. The other asks whether returns got counted twice. That second look is a habit worth learning.</p>
        <p>At Redwood, you get time to follow the question. Pull the records, try an idea, and walk someone through what you found.</p>
      </div>
    </div>
    <LearningPhilosophy />
  </section>;
}
