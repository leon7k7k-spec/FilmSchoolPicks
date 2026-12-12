// Film slug, theme, title, credits, synopsis and viewing note.
const films = [
  ["in-the-mood-for-love", "Love & Distance", "In the Mood for Love", "2000   ·   Wong Kar-wai", "Two neighbors in Hong Kong start comparing the things their spouses bring home. A tie and a handbag give them away.", "Watch the trips to the noodle stall. The same narrow staircase keeps bringing two people close enough to touch. Each time the music starts, I find myself hoping one of them will stop walking."],
  ["love-letter", "Love & Distance", "Love Letter", "1995   ·   Shunji Iwai", "A letter sent to a dead fiancé receives an answer from a stranger who shares his name.", "A library card can tell a love story. Look at who handles the books and who reads the names inside them. The last discovery changes the meaning of a schoolboy’s ordinary habit."],
  ["portrait-of-a-lady-on-fire", "Love & Distance", "Portrait of a Lady on Fire", "2019   ·   Céline Sciamma", "A painter must memorize her subject’s face on walks along the coast of Brittany.", "The painter studies an ear, a hand, a way of walking. Then her model lists the painter’s own habits. I love how quickly that exchange turns a portrait sitting into a scene between equals."],
  ["happy-together", "Love & Distance", "Happy Together", "1997   ·   Wong Kar-wai", "Two lovers leave Hong Kong for Argentina with a waterfall on their itinerary and a breakup on the horizon.", "A tiny kitchen gives a tango just enough room. The camera stays close as the pair shuffle around the furniture. For a moment they seem to have found a place where they can live together."],
  ["three-colors-blue", "Love & Distance", "Three Colors: Blue", "1993   ·   Krzysztof Kieślowski", "After losing her family, Julie moves to Paris and tries to cut every remaining tie.", "A few bars of music can make the screen go black. Listen to how the score interrupts a conversation and how the scene resumes. Grief seems to have taken charge of the edit."],
  ["three-colors-red", "Love & Distance", "Three Colors: Red", "1994   ·   Krzysztof Kieślowski", "A model returns an injured dog to a retired judge who listens in on his neighbors.", "A telephone call takes us through a maze of wires. Later, windows let us see people who can barely reach each other. I keep thinking about the distance between hearing someone and knowing them."],
  ["waterloo-bridge", "Love & Distance", "Waterloo Bridge", "1940   ·   Mervyn LeRoy", "An air raid brings a ballet dancer and an officer together on a London bridge.", "At the Candlelight Club the musicians put out their lights one by one. The dance keeps going as the room disappears. It’s a farewell that starts long before either dancer leaves."],
  ["tokyo-story", "Family & Home", "Tokyo Story", "1953   ·   Yasujirō Ozu", "An elderly couple visit their grown children in Tokyo and discover how little room there is in a busy week.", "Notice who has time to sit down. A daughter-in-law with very little to spare gives the visitors her attention. After the family disperses, the rooms seem to hold on to the shape of those visits."],
  ["yi-yi", "Family & Home", "Yi Yi", "2000   ·   Edward Yang", "A wedding opens a year of small discoveries for three generations of a Taipei family.", "Yang-Yang photographs the backs of people’s heads so they can see what they usually miss. Try watching the windows the same way. Reflections often add a second story to the one in front of us."],
  ["pather-panchali", "Family & Home", "Pather Panchali", "1955   ·   Satyajit Ray", "Apu and his sister Durga follow a distant sound into a field of tall white grass.", "The children have to run to catch a glimpse of a train. Look at how long the grass fills the frame before the engine appears. A few seconds of machinery make their world feel suddenly enormous."],
  ["bicycle-thieves", "Family & Home", "Bicycle Thieves", "1948   ·   Vittorio De Sica", "A father and son search Rome for the stolen bicycle that makes a new job possible.", "At lunch Bruno watches a wealthier boy eat. His father tries to turn a plate of mozzarella into a celebration. That brief pause tells us exactly what the bicycle could buy them."],
  ["good-morning", "Family & Home", "Good Morning", "1959   ·   Yasujirō Ozu", "Two brothers go on a silence strike when their parents refuse to buy a television.", "The boys think grown-ups waste words on greetings. Once they stop saying hello, the neighbors start inventing reasons for the silence. Ozu gets a whole neighborhood into trouble with one missing phrase."],
  ["so-long-my-son", "Family & Home", "So Long, My Son", "2019   ·   Wang Xiaoshuai", "Two families drift apart after a tragedy and carry its consequences through decades of change in China.", "The film moves across years without always announcing the jump. A haircut, a room or the age of a child helps us find our bearings. The past can feel as close as the next cut."],
  ["an-elephant-sitting-still", "Family & Home", "An Elephant Sitting Still", "2018   ·   Hu Bo", "Four people in a northern Chinese city hear about an elephant in Manzhouli that spends its days sitting still.", "The camera follows so closely behind a shoulder that the street ahead often dissolves into blur. After hours of this, the idea of a journey feels like a chance to see farther than the next few steps."],
  ["psycho", "Mystery & Truth", "Psycho", "1960   ·   Alfred Hitchcock", "A runaway secretary checks into a roadside motel where the owner keeps stuffed birds in the parlor.", "Watch the birds during the conversation over dinner. Some perch quietly while others hang overhead with wings spread. The angle changes as Norman speaks, and the room seems to close around his guest."],
  ["persona", "Mystery & Truth", "Persona", "1966   ·   Ingmar Bergman", "An actress stops speaking. The nurse caring for her fills the silence with increasingly intimate stories.", "Try following the listener during a confession. A face that gives almost nothing away can make the speaker reveal a little more. Eventually even the boundary between the two faces becomes uncertain."],
  ["rashomon", "Mystery & Truth", "Rashomon", "1950   ·   Akira Kurosawa", "Under a ruined gate, strangers trade accounts of a crime in the woods.", "When the same encounter returns, watch the performers’ posture. A confident stride in one account becomes an awkward scramble in another. Each storyteller seems to have cast a different actor in the same role."],
  ["the-cabinet-of-dr-caligari", "Mystery & Truth", "The Cabinet of Dr. Caligari", "1920   ·   Robert Wiene", "A traveling showman brings a sleepwalker to a town of crooked roofs and painted shadows.", "Follow a shadow to its source. Sometimes it belongs to the scenery itself. The painted streets seem to have made up their minds about danger before anyone has stepped into them."],
  ["memories-of-murder", "Mystery & Truth", "Memories of Murder", "2003   ·   Bong Joon Ho", "Detectives struggle to connect a string of murders in rural South Korea as evidence slips away.", "At the first crime scene, look past the detective. Children wander about and a tractor rolls through the field. The background tells us how quickly the clues can vanish."],
  ["following", "Mystery & Truth", "Following", "1998   ·   Christopher Nolan", "A young writer starts following strangers through London until one of them turns around.", "A haircut and a bruised face become useful clues to the order of events. I like the way the film trains us to inspect the writer with the same curiosity he directs at strangers."]
];

const filters = document.querySelectorAll(".filters a");
const detail = document.querySelector("#detail");
const themes = {love: "Love & Distance", family: "Family & Home", mystery: "Mystery & Truth"};

function render() {
  const key = location.hash.slice(1);
  if (filters.length) {
    if (key === "random") {
      const film = films[Math.floor(Math.random() * films.length)];
      location.replace("film.html#" + film[0]);
      return;
    }
    filters.forEach(link => link.setAttribute("aria-current", String(link.hash === "#" + (key || "all"))));
    document.querySelectorAll(".card").forEach(card => {
      card.hidden = Boolean(themes[key]) && card.dataset.theme !== themes[key];
    });
  }

  // Direct links and the Next film button use the same detail page.
  if (detail) {
    const index = Math.max(0, films.findIndex(film => film[0] === key));
    const [slug, theme, title, credits, story, note] = films[index];
    document.title = title + " | Film School Picks";
    detail.innerHTML = `
      <img src="art/${slug}.jpg" alt="">
      <div>
        <small>${theme}</small>
        <h1>${title}</h1>
        <div class="meta">${credits}</div>
        <p>${story}</p>
        <h2>What to watch for</h2>
        <p>${note}</p>
      </div>`;
    document.querySelector("#next").href = "#" + films[(index + 1) % films.length][0];
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", render);
render();
