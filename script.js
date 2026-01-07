const messages = {
  "2026-01-07": "13 years later and you’re still here. Guess we’re stuck with each other 😌🤝",
  "2026-01-08": "Some friendships fade. Ours just upgraded 🆙✨",
  "2026-01-09": "You’ve seen all my phases and still stayed. Respect 🫡😂",
  "2026-01-10": "Not everyone gets a best friend like you. I got lucky 🍀",
  "2026-01-11": "Thanks for being my constant in all the chaos 🌪️🤍",
  "2026-01-12": "Low days feel lighter knowing you exist 🫂",
  "2026-01-13": "From kids to this version of us… wild journey huh 😄",
  "2026-01-14": "You’re proof that some bonds don’t need daily talks 💙",
  "2026-01-15": "Best friends don’t judge — they just roast 😌🔥",
  "2026-01-16": "No matter where life takes us, you’re still “my person” 🤝",
  "2026-01-17": "You know all my secrets and still trust me. Brave soul 😭😂",
  "2026-01-18": "Friendship like ours isn’t found — it’s built 🧱🤍",
  "2026-01-19": "If loyalty had a face, it’d look like you 🫶",
  "2026-01-20": "You’re one of the reasons my childhood was amazing 🌈",
  "2026-01-21": "Thanks for never making me feel alone 🤍",
  "2026-01-22": "Through fights, distance, silence — we survived 💪",
  "2026-01-23": "Some people come and go. You stayed. That matters 🌟",
  "2026-01-24": "We don’t talk every day, but when we do — it’s home 🏠",
  "2026-01-25": "You’ve grown so much, and I’m proud of you 💙",
  "2026-01-26": "Life’s better knowing I have a friend like you 😌",
  "2026-01-27": "Thanks for knowing me better than I know myself sometimes 😅",
  "2026-01-28": "You’re family, not just a friend 🫂",
  "2026-01-29": "No matter how busy life gets, you still matter to me 🤍",
  "2026-01-30": "Our bond > time > distance > everything 💫",
  "2026-01-31": "End of January reminder: you’re valued 🌟",

  "2026-02-01": "New month, same best friend energy 😎",
  "2026-02-02": "You’re one of my safest people 🤍",
  "2026-02-03": "Thank you for always being real with me 🫶",
  "2026-02-04": "Best friends age like fine wine 🍷😂",
  "2026-02-05": "You’ve seen my worst and stayed. That’s rare 💎",
  "2026-02-06": "Some friendships feel forced. Ours feels natural 🌱",
  "2026-02-07": "No matter how far life stretches us, the bond stays 🤝",
  "2026-02-08": "You’re my “remember when” person 😄",
  "2026-02-09": "Thanks for every laugh, rant, and silence 🫂",
  "2026-02-10": "Friendship like this deserves appreciation — so here it is 💙",
  "2026-02-11": "You make life feel less heavy 🕊️",
  "2026-02-12": "Lucky to grow up with you 🌟",
  "2026-02-13": "You’re my constant reminder that good people exist 🤍",
  "2026-02-14": "Everyone celebrates love today — I celebrate friendship 💙✨",
  "2026-02-15": "Still thankful for you, even after all these years 😌",
  "2026-02-16": "You’re not just part of my past, but my present 🤝",
  "2026-02-17": "Some bonds don’t need validation. Ours is one of them 💫",
  "2026-02-18": "You’re one of the reasons I believe in long-term connections 🧿",
  "2026-02-19": "Life’s ups and downs feel manageable with you around 🫶",
  "2026-02-20": "We’ve changed, but the friendship stayed 💙",
  "2026-02-21": "Thank you for being you — that’s enough 🤍",
  "2026-02-22": "Your presence in my life is not accidental 🌟",
  "2026-02-23": "Even silence with you feels comfortable 😌",
  "2026-02-24": "Friendship level: unbreakable 🔒",
  "2026-02-25": "You matter more than you think 💙",
  "2026-02-26": "We don’t need daily talks to stay connected 🤝",
  "2026-02-27": "Thanks for all the memories and many more to come 🌈",
  "2026-02-28": "End of Feb reminder: you’re appreciated 🤍",

  "2026-03-01": "New month, old friendship, same trust 🫂",
  "2026-03-02": "You’re one of my life’s permanent chapters 📖",
  "2026-03-03": "Thanks for never pretending around me 💙",
  "2026-03-04": "Not everyone gets a 13-year bond. We did 😌",
  "2026-03-05": "Life’s unpredictable — our friendship isn’t 🤝",
  "2026-03-06": "You’re one of the few who truly knows me 🤍",
  "2026-03-07": "Some friendships grow quietly — like ours 🌱",
  "2026-03-08": "Thankful for you today and always 💙",
  "2026-03-09": "From silly fights to deep talks — we’ve done it all 😄",
  "2026-03-10": "You’re proof that real friendships still exist 🌟",
  "2026-03-11": "Distance never weakened what we built 🫂",
  "2026-03-12": "You’ve been a blessing in my life 🤍",
  "2026-03-13": "Almost the end of this calendar, but not our bond 😌",
  "2026-03-14": "🎁 13 years, countless memories, endless trust. Forever grateful for you 💙🤝"
};

const calendar = document.getElementById("calendar");
const today = new Date().toISOString().split("T")[0];

Object.keys(messages).forEach(date => {
  const day = document.createElement("div");
  day.className = "day";

  if (date > today) day.classList.add("locked");
  if (date === "2026-03-14") day.classList.add("birthday");

  day.innerHTML = `
    <div class="date">${date.slice(8)}</div>
    <div class="message">${messages[date]}</div>
    <div class="cover"></div>
  `;

  day.querySelector(".cover").onclick = () => {
    if (!day.classList.contains("locked")) {
      day.classList.add("revealed");
    }
  };

  calendar.appendChild(day);
});
