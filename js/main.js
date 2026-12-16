"use strict";

const CHARACTER_DATA = {
  raka: {
    index: "01 / 05",
    name: "Raka",
    origin: "Desa Persawahan",
    heading: "Raka, Petualang Muda Penjaga Pusaka",
    summary:
      "Petualang cerdik, berani, dan kompetitif yang selalu mengandalkan strategi matang. Ia mengejar liontin warisan kakeknya setelah segel pusaka itu terlepas.",
    image: "assets/images/card raka.png",
    audio: "assets/audio/raka 1-disempurnakan-v2.wav",
    durationSec: 35,
    storybook: null,
    paragraphs: [
      "Tumbuh di sebuah desa yang dikelilingi area persawahan, Raka dikenal sebagai petualang muda yang cerdik, berani, dan kompetitif serta selalu mengandalkan strategi matang dalam menghadapi berbagai tantangan.",
      "Ketika liontin kesayangan sang kakek yang menyimpan banyak kenangan berharga bagi keluarganya hilang setelah segelnya tak sengaja terbuka, Raka bertekad kuat mengejarnya seorang diri menyusuri jejak terakhir benda tersebut. Meski harus berhadapan dengan medan berlumpur, derasnya aliran air, portal dimensi, hingga sulur duri tak terduga, ia terus beradaptasi dan pantang menyerah hingga pusaka keluarganya kembali."
    ]
  },
  hawl: {
    index: "02 / 05",
    name: "Hawl",
    origin: "Perbukitan Minang-Kera",
    heading: "Hawl, Pemikir Kedaulatan dari Minang-Kera",
    summary:
      "Kutu buku pemikir ekonomi politik lulusan Rotterdam-Hindia yang memperjuangkan kemandirian kaum Demi-Human lewat tulisan, diplomasi, dan koperasi.",
    image: "assets/images/card hawl.png",
    audio: "assets/audio/hawl 1-disempurnakan-v2.wav",
    durationSec: 42,
    storybook: {
      type: "pdf",
      url: "assets/docs/HawlDanCahayaKejujuran_BukuCeritaBergambar_MuchammadAffan_3.pdf",
      downloadName: "Cerita-Bergambar-Hawl.pdf"
    },
    paragraphs: [
      "Lahir di Perbukitan Minang-Kera yang dikenal sebagai tanah para pemikir, Hawl tumbuh sebagai kutu buku yang lebih gemar berdiskusi dengan tetua desa ketimbang bermain. Rasa ingin tahunya membawanya menempuh studi ekonomi politik di Rotterdam-Hindia hingga menyadari bahwa kemerdekaan sejati membutuhkan kemandirian ekonomi di samping kedaulatan politik.",
      "Sekembalinya dari perantauan, ia mendedikasikan hidupnya untuk membebaskan kaum Demi-Human lewat tulisan, diplomasi, dan sistem koperasi. Perjuangan kritis itu sempat membuatnya diasingkan ke pulau terpencil, namun justru ia manfaatkan untuk memberdayakan warga lokal. Menjelang terbukanya portal dimensi, ia menyatukan visinya bersama Sang Orator demi kedaulatan seluruh ras di Hindia-Nusantara."
    ]
  },
  triatta: {
    index: "03 / 05",
    name: "Triatta-01",
    origin: "Menara Utama Kota Siber",
    heading: "Triatta-01, Penjaga Memori Sejarah Kota Siber",
    summary:
      "Robot generasi pertama berzirah putih, merah tua, dan biru tua berdasi merah. Ia adalah pemikir terukur yang menjaga stabilitas sistem kota secara mandiri.",
    image: "assets/images/card triatta.png",
    audio: "assets/audio/triatta 1-disempurnakan-v2.wav",
    durationSec: 38,
    storybook: {
      type: "pdf",
      url: "assets/docs/Buku Cerita_Penyelamatan Kota dari Virus_Nabila Anindya R(2507431003)_TMD 2_20260419_234033_0000_compressed.pdf",
      downloadName: "Cerita-Bergambar-Triatta-01.pdf"
    },
    paragraphs: [
      "Tampil gagah dan rapi dalam balutan zirah putih, merah tua, dan biru tua yang dilengkapi aksen dasi merah serta mata bulat ekspresif di balik visor hitamnya, Triatta-01 adalah robot generasi pertama yang dirancang bukan sebagai petarung garis depan, melainkan sebagai pemikir sekaligus penjaga memori sejarah di Kota Siber.",
      "Dari balik Menara Utama, mentor berpembawaan tenang dan terukur ini mendedikasikan pengalamannya untuk membimbing para penerus demi menjaga stabilitas sistem kota secara mandiri. Berpegang teguh pada integritas data serta keseimbangan antara ketenangan berpikir dan keberanian bertindak, Triatta-01 selalu menolak solusi instan yang gegabah demi menuntaskan akar masalah dengan perhitungan matang."
    ]
  },
  fatimah: {
    index: "04 / 05",
    name: "Ratu Fatimah",
    origin: "Kerajaan Jayantara",
    heading: "Ratu Fatimah, Penjaga Kain Persatuan Jayantara",
    summary:
      "Ratu berhati lembut yang memikul tanggung jawab takhta di tengah duka saat Kain Persatuan raib, sebelum bangkit menyatukan kembali rakyatnya.",
    image: "assets/images/card fatimah.png",
    audio: "assets/audio/fatimah 1-disempurnakan-v2.wav",
    durationSec: 40,
    storybook: {
      type: "embed",
      url: "https://heyzine.com/flip-book/538a464a07.html"
    },
    paragraphs: [
      "Tumbuh besar di Kerajaan Jayantara dengan kenangan masa kecil menyaksikan pengibaran Kain Persatuan bersama mendiang ibunya, Ratu Fatimah yang dikenal baik hati harus memikul tanggung jawab takhta di tengah duka mendalam yang perlahan membuatnya murung dan mengurung diri.",
      "Kepemimpinannya semakin teruji saat Kain Persatuan tiba-tiba raib dan memicu kerusuhan warga, situasi yang kian diperparah oleh fitnah keji hingga mendorong sang ratu memperketat penjagaan. Namun, tembok kesedihan dan keterasingan itu akhirnya runtuh ketika seorang anak kecil pemberani menghampiri Ratu Fatimah yang sedang termenung di bawah pohon dan mengajaknya turun ke pasar, mengembalikan kehangatan hubungannya bersama rakyat Jayantara."
    ]
  },
  asmara: {
    index: "05 / 05",
    name: "Asmara",
    origin: "Tepi Danau Tenang",
    heading: "Asmara, Penjahit Bendera Persatuan Danau",
    summary:
      "Angsa berhati lembut yang menolak menyerah setelah badai meluluhlantakkan danau. Ia menjahit ulang bendera kain batik hingga persatuan warga kembali kuat.",
    image: "assets/images/card asmara.png",
    audio: "assets/audio/asmara 1-disempurnakan-v2.wav",
    durationSec: 36,
    storybook: {
      type: "pdf",
      url: "assets/docs/Cerita Bergambar_Tivany Arnellita.pdf",
      downloadName: "Cerita-Bergambar-Asmara.pdf"
    },
    paragraphs: [
      "Di tepi danau yang tenang, hiduplah Asmara, seekor angsa berhati lembut yang dikenal terampil menjahit dan selalu membantu sesama demi menghadirkan kebahagiaan dari hal-hal kecil.",
      "Ketika badai besar tiba-tiba melanda hingga meluluhlantakkan tempat tinggal, mematahkan semangat para penghuni danau, serta merobohkan bendera kain batik yang menjadi simbol kebersamaan mereka, Asmara menolak untuk menyerah. Dengan tekun seorang diri di atas dermaga kayu, ia mengumpulkan sisa-sisa kain dari puing-puing dan menjahitnya kembali hingga bendera persatuan tersebut berdiri lebih kuat dari sebelumnya."
    ]
  }
};

const ACTION_CARD_DATA = {
  wind: {
    title: "Wind Push (-2)",
    category: "Attack Card",
    tagClass: "tag-portal",
    image: "assets/images/att card.png",
    effect: "Saat segel liontin pecah, tekanan udara antardimensi membentuk pusaran angin tajam di sepanjang jalur hutan. Dalam perburuan, petualang dapat mengarahkan hembusan ini untuk mendesak pesaing mundur 2 langkah menjauh dari altar.",
    tip: "Angin liar ini paling sering menjatuhkan petualang yang melangkah terlalu dekat dengan ujung sulur duri raksasa di jalur tengah labirin."
  },
  tornado: {
    title: "Tornado Push (-4)",
    category: "Attack Card",
    tagClass: "tag-portal",
    image: "assets/images/card-tornado.png",
    effect: "Ketika dua celah portal berbenturan di langit persawahan, terciptalah badai tornado biru yang memorak-porandakan arah langkah para penjelajah. Gelombang badai ini menghempaskan pesaing di depan mundur 4 langkah sekaligus.",
    tip: "Mendekati puncak petak 90 sampai 99, badai inilah yang kerap membuyarkan harapan petualang yang hampir menyentuh Gerbang Altar Liontin."
  },
  reverse: {
    title: "Reverse",
    category: "Control Card",
    tagClass: "tag-orange",
    image: "assets/images/cont card.png",
    effect: "Retaknya batas dimensi tidak hanya mengubah daratan, tetapi juga memutar arus waktu di dalam belantara. Urutan perjalanan para petualang berbalik arah, mengubah siapa yang mengejar dan siapa yang dikejar.",
    tip: "Fenomena ini mencerminkan benturan lima semesta yang tidak pernah berjalan searah; posisi aman bisa berubah menjadi ancaman dalam sekejap."
  },
  skip: {
    title: "Skip",
    category: "Control Card",
    tagClass: "tag-orange",
    image: "assets/images/cont card 2.png",
    effect: "Di beberapa sudut labirin, kabut energi liontin sempat membekukan waktu bagi siapa pun yang melintasinya. Petualang berikutnya terpaksa terhenti di tempat dan melewatkan satu putaran perjalanan.",
    tip: "Momen jeda ruang inilah yang sering dimanfaatkan Raka atau para penyintas lain untuk mengejar ketertinggalan saat lawan sudah melaju terlalu jauh."
  },
  swap: {
    title: "Swap",
    category: "Control Card",
    tagClass: "tag-orange",
    image: "assets/images/cont card 3.png",
    effect: "Anomali paling tak terduga dari serpihan energi liontin: dua titik ruang saling bertukar seketika. Seorang petualang yang terpuruk di jalur bawah bisa berpindah tepat ke posisi pesaing yang sedang berada di puncak.",
    tip: "Dalam proses kreatif Kelompok 3 DKV, fenomena Swap sempat diperdebatkan cukup panjang sebelum disempurnakan sebagai Control Card demi menjaga ketegangan cerita hingga akhir."
  },
  wild: {
    title: "Wild Card",
    category: "Special Wild",
    tagClass: "tag-dark",
    image: "assets/images/wild card.png",
    effect: "Berbeda dari anomali lain yang bersifat tunggal, kartu langka ini menyimpan resonansi murni Liontin Kakek. Pemegangnya bebas menyalurkannya menjadi serangan angin (-2 atau -4), Reverse, Skip, atau perisai kebal saat terjerat sulur duri.",
    tip: "Kartu ini melambangkan harapan terakhir setiap tokoh dari Raka hingga Asmara untuk bertahan melintasi rintangan hutan yang ganas."
  }
};

function formatSeconds(sec) {
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return mins + ":" + String(rem).padStart(2, "0");
}

function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navList = document.getElementById("primary-nav");
  if (!toggleBtn || !navList) return;

  toggleBtn.addEventListener("click", function () {
    const isOpen = navList.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", function () {
    btn.hidden = window.scrollY < 320;
  });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initStoryPage() {
  const tabs = document.querySelectorAll("[data-character]");
  if (!tabs.length) return;

  const imgEl = document.getElementById("story-char-img");
  const headingEl = document.getElementById("story-char-heading");
  const summaryEl = document.getElementById("story-char-summary");
  const scrollTitleEl = document.getElementById("scroll-lore-title");
  const loreBodyEl = document.getElementById("story-lore-body");

  const audioBtn = document.getElementById("audio-toggle-btn");
  const playIcon = document.getElementById("audio-icon-play");
  const pauseIcon = document.getElementById("audio-icon-pause");
  const trackTitleEl = document.getElementById("audio-track-title");
  const timeLabelEl = document.getElementById("audio-time-label");
  const barFillEl = document.getElementById("audio-bar-fill");
  const progressWrap = document.getElementById("audio-progress-wrap");
  const statusMsgEl = document.getElementById("audio-status-msg");

  let activeKey = "raka";
  const audioPlayer = new Audio();
  audioPlayer.preload = "metadata";

  function syncAudioUI() {
    const total = isFinite(audioPlayer.duration) && audioPlayer.duration > 0
      ? audioPlayer.duration
      : CHARACTER_DATA[activeKey].durationSec;
    const current = isFinite(audioPlayer.currentTime) ? audioPlayer.currentTime : 0;
    const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
    barFillEl.style.width = pct + "%";
    progressWrap.setAttribute("aria-valuenow", String(pct));
    timeLabelEl.textContent = formatSeconds(current) + " / " + formatSeconds(total);
  }

  function setPlayingState(playing) {
    playIcon.hidden = playing;
    pauseIcon.hidden = !playing;
    audioBtn.setAttribute("aria-label", playing ? "Jeda narasi cerita" : "Putar narasi cerita");
  }

  function stopAudio(resetMsg) {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    setPlayingState(false);
    barFillEl.style.width = "0%";
    progressWrap.setAttribute("aria-valuenow", "0");
    const total = CHARACTER_DATA[activeKey].durationSec;
    timeLabelEl.textContent = "0:00 / " + formatSeconds(total);
    if (resetMsg && statusMsgEl) {
      statusMsgEl.textContent = "";
    }
  }

  function renderCharacter(key) {
    const data = CHARACTER_DATA[key];
    if (!data) return;
    activeKey = key;
    stopAudio(true);

    if (data.audio) {
      audioPlayer.src = encodeURI(data.audio);
      audioPlayer.load();
    } else {
      audioPlayer.removeAttribute("src");
    }

    imgEl.src = data.image;
    imgEl.alt = "Kartu karakter " + data.name;
    headingEl.textContent = data.heading;
    summaryEl.textContent = data.summary;
    scrollTitleEl.textContent = "Kisah Lengkap " + data.name;
    trackTitleEl.textContent = "Dengarkan Narasi Karakter: " + data.name;

    loreBodyEl.innerHTML = "";
    data.paragraphs.forEach(function (paraText) {
      const p = document.createElement("p");
      p.textContent = paraText;
      loreBodyEl.appendChild(p);
    });

    tabs.forEach(function (tab) {
      const selected = tab.getAttribute("data-character") === key;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
  }

  function toggleAudio() {
    const data = CHARACTER_DATA[activeKey];
    if (!data || !data.audio) return;

    if (!audioPlayer.paused) {
      audioPlayer.pause();
      setPlayingState(false);
      if (statusMsgEl) {
        statusMsgEl.textContent = "Narasi " + data.name + " dijeda.";
      }
      return;
    }

    const playPromise = audioPlayer.play();
    setPlayingState(true);
    if (statusMsgEl) {
      statusMsgEl.textContent = "Sedang memutar narasi " + data.name + ".";
    }
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(function () {
        setPlayingState(false);
        if (statusMsgEl) {
          statusMsgEl.textContent = "Gagal memutar file audio " + data.name + ".";
        }
      });
    }
  }

  audioPlayer.addEventListener("loadedmetadata", syncAudioUI);
  audioPlayer.addEventListener("timeupdate", syncAudioUI);
  audioPlayer.addEventListener("ended", function () {
    setPlayingState(false);
    audioPlayer.currentTime = 0;
    syncAudioUI();
    if (statusMsgEl) {
      statusMsgEl.textContent = "Narasi " + CHARACTER_DATA[activeKey].name + " selesai diputar.";
    }
  });

  if (progressWrap) {
    progressWrap.addEventListener("click", function (ev) {
      if (!isFinite(audioPlayer.duration) || audioPlayer.duration <= 0) return;
      const rect = progressWrap.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      audioPlayer.currentTime = ratio * audioPlayer.duration;
      syncAudioUI();
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      renderCharacter(tab.getAttribute("data-character"));
    });
  });

  document.querySelectorAll("[data-select-char]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderCharacter(btn.getAttribute("data-select-char"));
      const target = document.getElementById("character-spotlight");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (audioBtn) {
    audioBtn.addEventListener("click", toggleAudio);
  }

  const openStorybookBtn = document.getElementById("open-storybook-btn");
  const storybookModal = document.getElementById("storybook-modal");
  const storybookClose = document.getElementById("storybook-close");
  const storybookTitle = document.getElementById("storybook-title");
  const storybookActions = document.getElementById("storybook-actions");
  const storybookDownload = document.getElementById("storybook-download");
  const storybookExternal = document.getElementById("storybook-external");
  const storybookViewer = document.getElementById("storybook-viewer");
  const storybookFrame = document.getElementById("storybook-frame");
  const storybookEmpty = document.getElementById("storybook-empty");

  if (openStorybookBtn && storybookModal && storybookClose) {
    const openStorybook = bindModalClose(storybookModal, storybookClose, function () {
      if (storybookFrame) storybookFrame.src = "about:blank";
    });

    openStorybookBtn.addEventListener("click", function () {
      const data = CHARACTER_DATA[activeKey];
      if (!data) return;

      storybookTitle.textContent = "Cerita Bergambar " + data.name;

      if (data.storybook) {
        storybookEmpty.hidden = true;
        storybookViewer.hidden = false;
        storybookActions.hidden = false;
        storybookExternal.href = data.storybook.url;

        if (data.storybook.type === "pdf") {
          storybookFrame.src = data.storybook.url + "#view=FitH";
          storybookDownload.href = data.storybook.url;
          storybookDownload.setAttribute("download", data.storybook.downloadName);
          storybookDownload.hidden = false;
        } else {
          storybookFrame.src = data.storybook.url;
          storybookDownload.hidden = true;
        }
      } else {
        storybookFrame.src = "about:blank";
        storybookViewer.hidden = true;
        storybookActions.hidden = true;
        storybookDownload.hidden = true;
        storybookEmpty.hidden = false;
      }

      openStorybook();
    });
  }

  const params = new URLSearchParams(window.location.search);
  const initialChar = params.get("char");
  if (initialChar && CHARACTER_DATA[initialChar]) {
    renderCharacter(initialChar);
  } else {
    renderCharacter("raka");
  }
}

function bindModalClose(modal, closeBtn, onClose) {
  if (!modal || !closeBtn) return;

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (typeof onClose === "function") onClose();
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", function (ev) {
    if (ev.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !modal.hidden) closeModal();
  });

  return function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };
}

function initWorldPage() {
  const filterBtns = document.querySelectorAll("[data-card-filter]");
  const cardBtns = document.querySelectorAll(".action-card-btn");
  const cardModal = document.getElementById("card-modal");
  const cardModalClose = document.getElementById("card-modal-close");

  if (filterBtns.length && cardBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-card-filter");
        filterBtns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        cardBtns.forEach(function (card) {
          const cat = card.getAttribute("data-category");
          card.hidden = filter !== "all" && cat !== filter;
        });
      });
    });
  }

  if (cardModal && cardModalClose) {
    const openCardModal = bindModalClose(cardModal, cardModalClose);
    const modalImg = document.getElementById("card-modal-img");
    const modalCat = document.getElementById("card-modal-cat");
    const modalTitle = document.getElementById("card-modal-title");
    const modalEffect = document.getElementById("card-modal-effect");
    const modalTip = document.getElementById("card-modal-tip");

    cardBtns.forEach(function (card) {
      card.addEventListener("click", function () {
        const id = card.getAttribute("data-card-id");
        const info = ACTION_CARD_DATA[id];
        if (!info) return;
        modalImg.src = info.image;
        modalImg.alt = "Ilustrasi kartu " + info.title;
        modalCat.textContent = info.category;
        modalCat.className = "tag " + info.tagClass;
        modalTitle.textContent = info.title;
        modalEffect.textContent = info.effect;
        modalTip.textContent = info.tip;
        openCardModal();
      });
    });
  }

  const zoneControls = document.querySelectorAll("[data-zone]");
  if (zoneControls.length) {
    zoneControls.forEach(function (ctrl) {
      ctrl.addEventListener("click", function () {
        const selectedZone = ctrl.getAttribute("data-zone");
        zoneControls.forEach(function (el) {
          el.classList.toggle("is-active", el.getAttribute("data-zone") === selectedZone);
        });
      });
    });
  }
}

function initBrainstormingPage() {
  const cursorPill = document.getElementById("playtest-cursor");
  const gallerySection = document.getElementById("gallery");

  if (cursorPill && gallerySection) {
    let pointerActive = false;
    let lastX = -9999;
    let lastY = -9999;
    let syncTimer = null;

    function updateCursorState(x, y) {
      const target = document.elementFromPoint(x, y);
      const photo = target ? target.closest(".playtest-photo") : null;
      if (!photo) {
        cursorPill.classList.remove("is-visible");
        return;
      }

      const label = photo.getAttribute("data-cursor-label") || "Playtesting UAS";
      if (cursorPill.textContent !== label) {
        cursorPill.textContent = label;
      }
      cursorPill.classList.add("is-visible");

      const offsetX = 16;
      const offsetY = 18;
      const pillW = cursorPill.offsetWidth || 154;
      const pillH = cursorPill.offsetHeight || 36;
      const clampedX = Math.min(x + offsetX, window.innerWidth - pillW - 12);
      const clampedY = Math.min(y + offsetY, window.innerHeight - pillH - 12);
      cursorPill.style.transform = "translate3d(" + clampedX + "px, " + clampedY + "px, 0)";
    }

    function stopTracking() {
      pointerActive = false;
      cursorPill.classList.remove("is-visible");
      if (syncTimer) {
        clearInterval(syncTimer);
        syncTimer = null;
      }
    }

    gallerySection.addEventListener("pointermove", function (ev) {
      if (ev.pointerType === "touch") return;
      lastX = ev.clientX;
      lastY = ev.clientY;
      if (!pointerActive) {
        pointerActive = true;
        if (!syncTimer) {
          // Keep label synced when photos glide beneath a stationary cursor
          syncTimer = setInterval(function () {
            if (pointerActive) updateCursorState(lastX, lastY);
          }, 120);
        }
      }
      updateCursorState(lastX, lastY);
    });

    gallerySection.addEventListener("pointerleave", stopTracking);
    window.addEventListener("scroll", stopTracking, { passive: true });
  }

  const rulebookModal = document.getElementById("rulebook-modal");
  const rulebookClose = document.getElementById("rulebook-close");
  const openRulebookBtn = document.getElementById("open-rulebook-btn");
  if (rulebookModal && rulebookClose && openRulebookBtn) {
    const openRulebook = bindModalClose(rulebookModal, rulebookClose);
    openRulebookBtn.addEventListener("click", openRulebook);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  initBackToTop();
  initStoryPage();
  initWorldPage();
  initBrainstormingPage();
});
