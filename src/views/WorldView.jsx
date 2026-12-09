export default function WorldView() {
  return (
    <>
      <h2 id="tagline">
        This is a speculative world in which everyday life is built around care:
        for the land, for one another, and for the systems that sustain a
        community.
      </h2>

      <article className="world">
        {/* main content columns: origin story + day-to-day life blurb. */}
        <div className="world-columns">
          <section>
            <h2>How did we get here?</h2>

            <p>
              In 2050, worldwide society collapses as a result of human greed;
              capitalistic cruelty, unprecedented technological advancement,
              disregard for all that exists for the sake of monetary gain, and
              so forth. 10 most educated people from a range of generations come
              together to rewrite everything.
            </p>

            <p>
              They build a new system, from scratch, going back to their diverse
              roots, going back to the Earth, back to our land. A system built
              for the people by the people, eradicating the structures of
              capitalism and technocentrisism to revert to ecocentric,
              community-focused, ecologically-balanced living.
            </p>

            <p>
              Over centuries, our planet heals, nature reclaiming itself,
              regenerating and blooming all over again. Human relationships with
              one another heal, blossoming deep, meaningful connections and
              eradicating prejudice and discrimination. Human-nature
              relationships heal, ecosystems realigning, each and all living
              organisms living in complete equality, and peace winning above
              all.
            </p>

            <p>
              Time and time later, life is calm and thoughtful, humans, animals,
              and nature existing in a cycle of nurturing that goes in every
              direction. Animals have evolved to have natural magical powers,
              and they help humans in special ways. Humans have evolved to speak
              languages easily, nature has evolved and evolved as it always
              does.
            </p>
          </section>

          <section>
            <h2>Life, every day</h2>

            <p>
              This world revolves entirely around slow, intentional living.
              Waking up to the Sun's rhythm, living in community focused houses
              (closely knit separate houses, or larger buildings in a
              traditional indian style courtyard structure with big common areas
              and several rooms/flats).
            </p>

            <p>
              Aspects of cooking, feeding; all are shared experiences. People do
              these acts of service for each other, asked nothing monetary in
              return, but it is a barter system, a give and take interaction.
            </p>

            <p>
              People volunteer at the fields, to produce harvest that benefits
              all, as it is the main source of food for the whole community.
              Cattle all roam free, and are only bred for milk and dairy- not
              meat.
            </p>

            <p>
              The educational environments are nourishing and focused on
              children and growth rather than profit, and community gatherings
              are a big important occurrence.
            </p>

            <p>
              Shanti is an ongoing act of imagining: a collection of places,
              gestures, relationships, and ways of living that may offer another
              perspective on the future.
            </p>
          </section>
        </div>

        {/* content columns: references + link to related story. */}
        <div className="world-columns world-resources">
          <section>
            <h2>References &amp; acknowledgements</h2>

            <ul>
              <li>
                <strong>Braiding Sweetgrass</strong> · Robin Wall Kimmerer
                <br />
                Indigenous ways of knowing and relating to the land.
              </li>

              <li>
                <strong>Ancient South Asian culture and practices</strong>
                <br />
                Gurukala (the traditional system of ancient Indian education),
                rituals of respecting the land, community living, so forth.
              </li>

              <li>
                <strong>Carrier Bag Theory of Fiction</strong> · Ursula Le Guin
                <br />A perspective on storytelling that emphasizes collective
                experience and interconnectedness.
              </li>

              <li>
                <strong>Studio Ghibli animism</strong>
                <br />
                The idea that all things, living and non-living, have a spirit
                or essence.
              </li>
            </ul>
          </section>

          <section>
            <h2>Read the story</h2>

            <p>
              Experience shanti through a short narrative—the starting point of
              my conceptualization of this world.
            </p>

            <a
              className="story-link"
              href="https://docs.google.com/document/d/1tnbyTTBIktOxVPgWe8_yTdlFku_yeGZXdIFe7Pfj-D4/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              Go to the story ↗
            </a>
          </section>
        </div>

        <footer>
          A world designed for a peaceful, fulfilling life, for all.
        </footer>
      </article>
    </>
  );
}
