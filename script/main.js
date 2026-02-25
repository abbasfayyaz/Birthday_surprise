let tl; // global timeline
const correctPassword = "22092020"; // ← your secret word

const overlay = document.getElementById("password-overlay");
const input = document.getElementById("secret-input");
const btn = document.getElementById("secret-btn");
const error = document.getElementById("secret-error");

// Password check
btn.onclick = () => {
  if(input.value === correctPassword) {
    overlay.style.display = "none"; // hide overlay
    fetchData(); // start animation
  } else {
    error.style.display = "block"; // show error
  }
};

// Optional: allow Enter key to submit
input.addEventListener("keypress", (e) => {
  if(e.key === "Enter") btn.click();
});

const fetchData = () => {
  fetch("customize.json")
    .then(data => data.json())
    .then(data => {
      const keys = Object.keys(data);
      keys.forEach(key => {
        if (data[key] !== "") {
          const el = document.querySelector(`[data-node-name*="${key}"]`);
          if (key === "imagePath") el.setAttribute("src", data[key]);
          else el.innerText = data[key];
        }
      });
      animationTimeline();
    });
};

const animationTimeline = () => {
  const textBoxChars = document.querySelector(".hbd-chatbox");
  const hbd = document.querySelector(".wish-hbd");

  // Split letters for animation
  if (!textBoxChars.dataset.split) {
    textBoxChars.innerHTML = `<span>${textBoxChars.innerHTML.split("").join("</span><span>")}</span>`;
    textBoxChars.dataset.split = "true";
  }
  if (!hbd.dataset.split) {
    hbd.innerHTML = `<span>${hbd.innerHTML.split("").join("</span><span>")}</span>`;
    hbd.dataset.split = "true";
  }

  const ideaTextTrans = { opacity: 0, y: -20 };
  const ideaTextTransLeave = { opacity: 0, y: 20 };

  tl = new TimelineMax({ paused: true });

  // Container visible
  tl.to(".container", 0.1, { visibility: "visible" });

  // Intro
  tl.from(".one", 0.7, { opacity: 0, y: 10 });
  tl.from(".two", 0.4, { opacity: 0, y: 10 });
  tl.to(".one", 0.7, { opacity: 0, y: 10 }, "+=2.5");
  tl.to(".two", 0.7, { opacity: 0, y: 10 }, "-=1");

  // Birthday Text
  tl.from(".three", 0.7, { opacity: 0, y: 10 });
  tl.to(".three", 0.7, { opacity: 0, y: 10 }, "+=2");

  // Chatbox
  tl.from(".four", 0.7, { scale: 0.2, opacity: 0 });
  tl.from(".fake-btn", 0.3, { scale: 0.2, opacity: 0 });
  tl.staggerTo(".hbd-chatbox span", 0.5, { visibility: "visible" }, 0.05);
  tl.to(".four", 0.5, { scale: 0.2, opacity: 0, y: -150 }, "+=0.7");

  // Each idea individually (pause after each idea)
  for (let i = 1; i <= 20; i++) {
    const idea = `.idea-${i}`;
    tl.from(idea, 0.8, ideaTextTrans);
    tl.addPause(); // pause here so next button works
    tl.to(idea, 0.7, ideaTextTransLeave);
  }

  // Balloons & final images
  tl.staggerFromTo(".baloons img", 2.5, { opacity: 0.9, y: 1400 }, { opacity: 1, y: -1000 }, 0.2);
  tl.from(".lydia-dp", 0.5, { scale: 2, opacity: 0 }, "-=2");
  tl.from(".hat", 0.5, { y: 200, opacity: 0 });
  tl.staggerFrom(".wish-hbd span", 0.7, { opacity: 0, y: -50 }, 0.1);
  tl.from(".wish h5", 0.5, { opacity: 0, y: 10 });
  tl.staggerTo(".eight svg", 1.5, { visibility: "visible", opacity: 0, scale: 80, repeat: 3, repeatDelay: 1.4 }, 0.3);
  tl.to(".six", 0.5, { opacity: 0, y: 30 });
  tl.staggerFrom(".nine p", 1, ideaTextTrans, 1.2);

  // Auto-start animation
  tl.play();

  // REPLAY button
  const replayBtn = document.querySelector('[data-node-name="replayText"]');
  replayBtn.onclick = () => tl.restart();

  // Debug toolbar
  const toolbar = document.createElement("div");
  toolbar.id = "debug-toolbar";
  toolbar.style = "position:fixed;top:10px;left:10px;z-index:9999;background:rgba(255,255,255,0.8);padding:5px 10px;border-radius:5px;font-family:sans-serif;font-size:0.9rem;";
  toolbar.innerHTML = `
    <button id="btn-restart">Restart</button>
    <button id="btn-prev">Prev</button>
    <button id="btn-next">Next</button>
    <button id="btn-end">End</button>
  `;
  document.body.appendChild(toolbar);

  const buttons = {
    restart: document.getElementById("btn-restart"),
    prev: document.getElementById("btn-prev"),
    next: document.getElementById("btn-next"),
    end: document.getElementById("btn-end")
  };

  // Toolbar button functionality
  buttons.restart.onclick = () => tl.restart();
  buttons.end.onclick = () => tl.progress(1);
  buttons.next.onclick = () => tl.play(); // play to next pause
  buttons.prev.onclick = () => tl.reverse(); // go back to previous pause

  // Toolbar button style
  const style = document.createElement("style");
  style.innerHTML = `
    #debug-toolbar button { margin:2px; padding:4px 6px; font-size:0.8rem; border:1px solid #c2185b; border-radius:3px; background-color:#f8bbd0; cursor:pointer; }
    #debug-toolbar button:hover { background-color:#f06292; color:#fff; }
  `;
  document.head.appendChild(style);
};
