(() => {
  const classScreen = document.getElementById("class-screen");
  const studyScreen = document.getElementById("study-screen");
  const classListEl = document.getElementById("class-list");

  const backBtn = document.getElementById("back-btn");
  const shuffleBtn = document.getElementById("shuffle-btn");
  const currentClassNameEl = document.getElementById("current-class-name");
  const cardProgressEl = document.getElementById("card-progress");
  const progressBarFill = document.getElementById("progress-bar-fill");

  const flashcardEl = document.getElementById("flashcard");
  const frontContentEl = document.getElementById("front-content");
  const backWordEl = document.getElementById("back-word");
  const backExampleEl = document.getElementById("back-example");
  const speakBtn = document.getElementById("speak-btn");

  const prevBtn = document.getElementById("prev-btn");
  const flipBtn = document.getElementById("flip-btn");
  const nextBtn = document.getElementById("next-btn");

  let activeCards = [];
  let currentIndex = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  function renderClassList() {
    classListEl.innerHTML = "";

    CLASSES_DATA.forEach((cls) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "class-card";

      const info = document.createElement("div");
      info.className = "class-card-info";

      const title = document.createElement("h2");
      title.textContent = cls.name;

      const desc = document.createElement("p");
      desc.textContent = cls.description || "";

      info.appendChild(title);
      if (cls.description) info.appendChild(desc);

      const count = document.createElement("span");
      count.className = "class-count";
      count.textContent = `${cls.cards.length} ${cls.cards.length === 1 ? "card" : "cards"}`;

      btn.appendChild(info);
      btn.appendChild(count);

      btn.addEventListener("click", () => startClass(cls));
      classListEl.appendChild(btn);
    });
  }

  function startClass(cls) {
    activeCards = [...cls.cards];
    currentIndex = 0;
    currentClassNameEl.textContent = cls.name;
    classScreen.classList.remove("active");
    studyScreen.classList.add("active");
    renderCard();
  }

  function renderCard() {
    if (!activeCards.length) return;

    const card = activeCards[currentIndex];
    flashcardEl.classList.remove("is-flipped");

    // Front: image, definition, or both
    frontContentEl.innerHTML = "";

    if (card.image) {
      const img = document.createElement("img");
      img.className = "card-image";
      img.src = card.image;
      img.alt = "Vocabulary visual clue";
      img.loading = "eager";
      frontContentEl.appendChild(img);
    }

    if (card.definition) {
      const def = document.createElement("p");
      def.className = "card-definition";
      def.textContent = card.definition;
      frontContentEl.appendChild(def);
    }

    // Back: word + optional example
    backWordEl.textContent = card.word;
    backExampleEl.textContent = card.example || "";
    backExampleEl.style.display = card.example ? "block" : "none";

    // Progress
    const total = activeCards.length;
    cardProgressEl.textContent = `${currentIndex + 1} / ${total}`;
    progressBarFill.style.width = `${((currentIndex + 1) / total) * 100}%`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === total - 1;
  }

  function toggleFlip() {
    flashcardEl.classList.toggle("is-flipped");
  }

  function goNext() {
    if (currentIndex < activeCards.length - 1) {
      currentIndex += 1;
      renderCard();
    }
  }

  function goPrev() {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderCard();
    }
  }

  function shuffleCards() {
    for (let i = activeCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [activeCards[i], activeCards[j]] = [activeCards[j], activeCards[i]];
    }
    currentIndex = 0;
    renderCard();
  }

  function speakCurrentWord(event) {
    if (event) event.stopPropagation();
    const card = activeCards[currentIndex];
    if (!card || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(card.word);
    utterance.lang = card.lang || "en-US";
    utterance.rate = 0.92;

    speakBtn.classList.add("speaking");
    utterance.onend = () => speakBtn.classList.remove("speaking");
    utterance.onerror = () => speakBtn.classList.remove("speaking");

    window.speechSynthesis.speak(utterance);
  }

  // Event Listeners
  backBtn.addEventListener("click", () => {
    window.speechSynthesis && window.speechSynthesis.cancel();
    studyScreen.classList.remove("active");
    classScreen.classList.add("active");
  });

  shuffleBtn.addEventListener("click", shuffleCards);
  flashcardEl.addEventListener("click", toggleFlip);
  flipBtn.addEventListener("click", toggleFlip);
  nextBtn.addEventListener("click", goNext);
  prevBtn.addEventListener("click", goPrev);
  speakBtn.addEventListener("click", speakCurrentWord);

  // Keyboard support
  document.addEventListener("keydown", (e) => {
    if (!studyScreen.classList.contains("active")) return;
    if (e.key === "ArrowRight") goNext();
    else if (e.key === "ArrowLeft") goPrev();
    else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggleFlip();
    }
  });

  // Mobile swipe support
  flashcardEl.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  flashcardEl.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    const dy = e.changedTouches[0].screenY - touchStartY;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  }, { passive: true });

  renderClassList();
})();
