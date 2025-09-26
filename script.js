// Songs data (same as in your React code)
const songs = [
  { title: "I'm just waking up", lyrics: `I'm just waking up at 10am\nI skip my breakfast\n...` },
  { title: "Ketti Mellam", lyrics: `Magarasi Magarasanum\nOnnu sernthachu\n...` },
  { title: "Raise Like a Sun", lyrics: `You Be The one\nJust raise like a sun\n...` },
  { title: "It's enough", lyrics: `Just looking at you is enough\nIt's enough to just listen\n...` },
  { title: "En Thanthaiyaga", lyrics: `En thanthai yaga unnai parpaenae\nEn thaai pola...` },
  { title: "Chinna Siripum", lyrics: `Chinna siripum sirikala\nPattathellam ethuvum marakala...` },
  { title: "Kaigal Anachi", lyrics: `engirundhu vanthavanuu ninaikatha\nunnakaga poranthavan...` },
  { title: "Neeyum Avalum", lyrics: `neeyum avalum sernthal\nsandhosa siripum koodi varu...` },
  { title: "En Iraiva", lyrics: `nam kaetpadhai avan kuduthuvital\nintha ulagamae irunduvidum...` }
];

// Sort songs by lyrics length
songs.sort((a, b) => a.lyrics.length - b.lyrics.length);

// Portfolio grid
const portfolio = document.querySelector(".portfolio");
songs.forEach(song => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <p>${song.lyrics.replace(/\n/g, "<br>")}</p>
    <h4>Song Title: ${song.title}</h4>
  `;
  portfolio.appendChild(card);
});

// Featured slider
const sliderTrack = document.getElementById("slider-track");
songs.concat(songs).forEach(song => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <p><strong>${song.title}</strong><br>${song.lyrics.replace(/\n/g, "<br>")}</p>
  `;
  sliderTrack.appendChild(card);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
