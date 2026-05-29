const profileImages = {
    jhj2075: "https://github.com/jhj2075.png"
  };

  Object.values(profileImages).forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  document.querySelectorAll("[data-profile-image]").forEach((img) => {
    img.src = profileImages[img.dataset.profileImage];
  });

  const profile = {
    name: "전형준",
    avatar: profileImages.jhj2075,
    portfolio: "Portfolio.html",
    github: "https://github.com/jhj2075",
    email: "flg989@naver.com"
  };

  const answers = {
    자기소개: "안녕하세요, 전형준입니다.\n기초를 중시하는 신입 백엔드 개발자입니다. 성실하게 배우고, 맡은 기능을 끝까지 구현하며, 프로젝트와 실무 경험을 바탕으로 꾸준히 성장하고 있습니다.",
    기술스택: "주요 기술 스택은 Java, Spring Boot, JDBC, MySQL, Oracle, AWS, Git/GitHub입니다.\n프로젝트에서는 Spring Boot 기반 API 구현, MySQL/JPA, JWT/OAuth2, WebSocket, Swagger, AWS 배포 환경을 경험했습니다.\nJavaScript, Python, C, Django, FastAPI, PostgreSQL도 사용해본 경험이 있습니다.",
    프로젝트: `대표 프로젝트는 아래 링크에서 볼 수 있습니다.
<div class="project-links">
  <a class="project-link" href="https://github.com/BitOracle-bitoracle/bitoracle-backend" target="_blank" rel="noreferrer">
    <strong>BitOracle</strong><span>가상자산 데이터 분석 및 정보 공유 플랫폼 · Spring Boot / WebSocket / AWS</span>
  </a>
  <a class="project-link" href="https://github.com/GreenSpark-greenspark/greenspark-backend" target="_blank" rel="noreferrer">
    <strong>GreenSpark</strong><span>전력 사용량과 요금을 분석하는 지속 가능 서비스 · Spring Boot / FastAPI / MySQL</span>
  </a>
  <a class="project-link" href="https://github.com/STEW-studio/stew-backend" target="_blank" rel="noreferrer">
    <strong>STEW</strong><span>운동 튜터와 튜티를 연결하는 스포츠 매칭 서비스 · Spring Boot / MySQL / AWS S3</span>
  </a>
  <div class="project-link">
    <strong>현장실습 인턴십</strong><span>공공기관 GIS 시스템과 산불 대시보드 개발 및 유지보수 · Spring / JavaScript / JSP / MyBatis</span>
  </div>
</div>`,
    "자격·수상": "자격증은 정보처리기사와 SQLD를 취득했습니다.\n수상 경험으로는 멋쟁이사자처럼 12기 프로젝트 성과보고회 대상, ESD 비교과 공모전 동상이 있습니다.",
    관심사: "관심사는 백엔드 기본기, 데이터베이스 설계, API 명세, 협업 과정에서의 커뮤니케이션입니다.\n기능을 빠르게 만드는 것뿐 아니라, 이해하기 쉽고 유지보수하기 좋은 구조를 고민합니다.",
    연락처: "연락은 이메일과 GitHub로 가능합니다.\nEmail: flg989@naver.com\nGitHub: github.com/jhj2075",
    포트폴리오: `포트폴리오는 여기에서 볼 수 있습니다.\n<a href="${profile.portfolio}" target="_blank" rel="noreferrer">PORTFLIX 열기</a>\n<a href="${profile.github}" target="_blank" rel="noreferrer">GitHub 열기</a>`
  };

  const chatBody = document.getElementById("chatBody");
  const inputField = document.getElementById("inputField");
  const sendBtn = document.getElementById("sendBtn");

  function getTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  }

  function appendMessage(text, mine = false, html = false) {
    const row = document.createElement("div");
    row.className = `msg-row${mine ? " mine" : ""}`;

    if (!mine) {
      const avatar = document.createElement("div");
      avatar.className = "avatar";
      avatar.innerHTML = `<img alt="${profile.name}" src="${profile.avatar}">`;
      row.appendChild(avatar);
    }

    const wrap = document.createElement("div");
    wrap.className = "bubble-wrap";

    if (!mine) {
      const sender = document.createElement("div");
      sender.className = "sender-name";
      sender.textContent = profile.name;
      wrap.appendChild(sender);
    }

    const line = document.createElement("div");
    line.style.display = "flex";
    line.style.alignItems = "flex-end";
    line.style.gap = "5px";
    if (mine) {
      line.style.flexDirection = "row-reverse";
    }

    const bubble = document.createElement("div");
    bubble.className = `bubble${mine ? " mine" : ""}`;
    if (html) {
      bubble.innerHTML = text;
    } else {
      bubble.textContent = text;
    }

    const meta = document.createElement("div");
    meta.className = "bubble-meta";
    if (mine) {
      const read = document.createElement("div");
      read.className = "read-badge";
      read.textContent = "읽음";
      meta.appendChild(read);
    }
    const time = document.createElement("div");
    time.className = "msg-time";
    time.textContent = getTime();
    meta.appendChild(time);

    line.appendChild(bubble);
    line.appendChild(meta);
    wrap.appendChild(line);
    row.appendChild(wrap);
    chatBody.appendChild(row);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function resolveAnswer(question) {
    const normalized = question.replace(/\s/g, "");
    if (normalized.includes("기술") || normalized.includes("스택")) return ["기술스택", false];
    if (normalized.includes("프로젝트") || normalized.includes("작업") || normalized.includes("깃허브") || normalized.includes("github")) return ["프로젝트", true];
    if (normalized.includes("자격") || normalized.includes("수상") || normalized.includes("정보처리") || normalized.includes("sqld")) return ["자격·수상", false];
    if (normalized.includes("관심") || normalized.includes("기본기") || normalized.includes("협업")) return ["관심사", false];
    if (normalized.includes("연락") || normalized.includes("이메일") || normalized.includes("깃허브") || normalized.includes("github")) return ["연락처", false];
    if (normalized.includes("포트폴리오") || normalized.includes("링크") || normalized.includes("사이트")) return ["포트폴리오", true];
    return ["자기소개", false];
  }

  function ask(question) {
    appendMessage(question, true);
    inputField.value = "";
    sendBtn.classList.remove("active");

    const [key, html] = resolveAnswer(question);
    setTimeout(() => {
      appendMessage(answers[key], false, html);
    }, 450);
  }

  document.querySelectorAll(".quick-replies button").forEach((button) => {
    button.addEventListener("click", () => ask(button.dataset.question));
  });

  inputField.addEventListener("input", () => {
    sendBtn.classList.toggle("active", inputField.value.trim().length > 0);
  });

  sendBtn.addEventListener("click", () => {
    const text = inputField.value.trim();
    if (text) ask(text);
  });

  inputField.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const text = inputField.value.trim();
      if (text) ask(text);
    }
  });

  setTimeout(() => {
    appendMessage("안녕하세요! 궁금한 걸 물어보면 전형준 포트폴리오 정보를 기준으로 답해드릴게요.", false);
  }, 450);
