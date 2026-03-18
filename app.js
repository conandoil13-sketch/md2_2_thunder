const keywordOptions = [
  "야작",
  "야식",
  "넷플릭스",
  "수다",
  "카페 작업",
  "산책",
  "출력",
  "전시",
  "사진",
  "드로잉",
  "플리마켓",
  "학식",
  "배달",
];

const timeOptions = ["지금 바로", "공강 2시간", "수업 끝나고", "야작 중", "주말 밤"];
const userTiers = ["WHITE", "YELLOW", "RED"];
const hostNames = ["하연", "지은", "태희", "예원", "수호", "지원", "신재", "서진", "수빈", "태강", "서휘", "윤아"];
const departmentData = [
  { label: "시각디자인학과", short: "시디", building: "조형관 4층", vibe: "야작과 피드백" },
  { label: "공업디자인학과", short: "공디", building: "조형관 3층", vibe: "전시랑 수다" },
  { label: "공간디자인학과", short: "공디", building: "조형관 2층", vibe: "답사와 산책" },
  { label: "의상디자인학과", short: "의디", building: "조형관 5층", vibe: "사진이랑 카페 작업" },
  { label: "도자공예학과", short: "도공", building: "조형관 지하", vibe: "청향이랑 쉬는 타임" },
  { label: "금속공예학과", short: "금공", building: "조형관 지하", vibe: "야식이랑 배달" },
  { label: "영상디자인학과", short: "영상", building: "형설관", vibe: "넷플릭스랑 버거" },
  { label: "자동차운송디자인학과", short: "자동차", building: "형설관", vibe: "산책이랑 사진" },
  { label: "AI디자인학과", short: "AI", building: "북악관 11층", vibe: "카페 작업이랑 공차" },
  { label: "AI디자인학과", short: "AI", building: "조형관 별관", vibe: "드로잉이랑 수다" },
];
const campusSpots = [
  "조형관 4층 시디 쪽 작업실 앞",
  "조형관 3층 공디 복도",
  "조형관 2층 공간디자인 계단 앞",
  "조형관 5층 의디 과방 앞",
  "조형관 지하 작업실 앞",
  "조형관 별관 앞 벤치",
  "북악관 11층 앞",
  "형설관 1층 앞",
  "법학관 앞 벤치",
  "법학관 옆 계단",
];
const foodSpots = ["복식", "법식", "k밥", "교식", "청향", "서브웨이", "버거운버거", "오지버거", "공차", "할리스", "사발떡볶이", "피플스플레이스"];
const deliveryFoods = ["우치찜", "마라탕", "육회비빔밥"];
const activityTemplates = [
  {
    title: ["야작하다", "과제하다", "작업하다", "마감치다"],
    follow: ["학식 ㄱ?", "배달 ㄱ?", "수다 ㄱ?", "잠깐 쉬자"],
    keywords: ["야작", "학식", "배달", "야작 중"],
    proof: ["야작 인증샷", "학식 인증", "배달 인증"],
  },
  {
    title: ["끝나고", "수업 끝나고", "공강에", "잠깐"],
    follow: ["넷플 같이 볼 사람", "버거 먹을 사람", "공차 갈 사람", "할리스 작업 메이트"],
    keywords: ["넷플릭스", "야식", "카페 작업", "수업 끝나고", "공강 2시간"],
    proof: ["카페 인증", "야식 인증", "모임 인증"],
  },
  {
    title: ["가볍게", "심심하면", "지금 바로", "잠깐"],
    follow: ["산책 + 사진", "전시 보고 수다", "드로잉 번개", "플리마켓 구경"],
    keywords: ["산책", "사진", "전시", "드로잉", "수다", "지금 바로"],
    proof: ["산책 인증", "사진 인증", "전시 인증"],
  },
];

function buildImage(label, accent = "#ffd447") {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2c070c" />
          <stop offset="50%" stop-color="#cf1020" />
          <stop offset="100%" stop-color="#140707" />
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#bg)" />
      <circle cx="470" cy="120" r="96" fill="${accent}" opacity="0.85" />
      <circle cx="150" cy="490" r="140" fill="#ff7d52" opacity="0.22" />
      <path d="M322 60 188 260h92l-18 184 152-218h-94l14-166Z" fill="#ffe89d" opacity="0.96"/>
      <text x="48" y="520" fill="white" font-size="46" font-family="Pretendard, Arial, sans-serif" font-weight="800">${label}</text>
    </svg>
  `;
  return `linear-gradient(160deg, rgba(207,16,32,0.22), rgba(255,212,71,0.08)), url("data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}")`;
}

const hosts = {};

hostNames.forEach((name, index) => {
  const department = departmentData[index % departmentData.length];
  const tier = userTiers[index % userTiers.length];
  hosts[`host_${index}`] = {
    id: `host_${index}`,
    name,
    level: tier,
    score: 72 + ((index * 7) % 25),
    intro: `${department.building} ${department.short} 쪽에서 ${department.vibe} 번개를 자주 여는 ${department.label} 호스트`,
    badges: [`인증 ${8 + index}회`, `리뷰 ${(4.3 + (index % 6) * 0.1).toFixed(1)}`, `${department.short} 생활권`],
    reviews: [
      `${name}이 열면 흐름이 가벼워서 편하게 들어가기 좋아요.`,
      `${department.building} 근처 번개를 자주 열어서 동선이 편했어요.`,
    ],
    proofs: [`${department.building} 인증`, `${foodSpots[index % foodSpots.length]} 인증`, `${department.label} 번개 인증`],
  };
});

let meets = [];

const state = {
  selectedKeywords: new Set(["야작", "야식"]),
  selectedTimes: new Set(["야작 중"]),
  activeFilter: null,
  search: "",
  joinedMeetIds: new Set(),
  activeDetailMeetId: null,
  liveMeetTimerId: null,
  createKeywords: [],
  userTier: userTiers[Math.floor(Math.random() * userTiers.length)],
};

hosts.me = {
  id: "me",
  name: "나",
  level: state.userTier,
  score: 90,
  intro: "요즘 갑자기 번개 열고 싶은 디자인과 학생",
  badges: ["첫 호스팅 준비중", "랜덤 등급 반영", "즉흥 번개 선호"],
  reviews: ["내가 만든 번개가 여기에 쌓일 예정이에요."],
  proofs: ["첫 모임 인증 대기중"],
};

meets = Array.from({ length: 6 }, () => createRandomMeet());

const onboarding = document.getElementById("onboarding");
const app = document.getElementById("app");
const keywordPicker = document.getElementById("keywordPicker");
const timePicker = document.getElementById("timePicker");
const interestChips = document.getElementById("interestChips");
const meetGrid = document.getElementById("meetGrid");
const summaryStrip = document.getElementById("summaryStrip");
const searchInput = document.getElementById("searchInput");
const detailScrim = document.getElementById("detailScrim");
const detailSheet = document.getElementById("detailSheet");
const profileSheet = document.getElementById("profileSheet");
const createSheet = document.getElementById("createSheet");
const tagsSheet = document.getElementById("tagsSheet");
const detailContent = document.getElementById("detailContent");
const profileContent = document.getElementById("profileContent");
const tagCatalog = document.getElementById("tagCatalog");
const userGradeBadge = document.getElementById("userGradeBadge");
const selectedKeywordTags = document.getElementById("selectedKeywordTags");
const keywordSearchInput = document.getElementById("keywordSearchInput");
const keywordSuggestions = document.getElementById("keywordSuggestions");
const createKeywordsInput = document.getElementById("createKeywordsInput");

function createChipButton(label, selectedSet, className = "chip") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  if (selectedSet.has(label)) {
    button.classList.add("active");
  }
  button.addEventListener("click", () => {
    if (selectedSet.has(label)) {
      selectedSet.delete(label);
    } else {
      selectedSet.add(label);
    }
    renderPickers();
    renderInterestChips();
    renderSummary();
    renderMeets();
  });
  return button;
}

function renderPickers() {
  keywordPicker.innerHTML = "";
  timePicker.innerHTML = "";

  keywordOptions.forEach((keyword) => {
    keywordPicker.appendChild(createChipButton(keyword, state.selectedKeywords));
  });

  timeOptions.forEach((time) => {
    timePicker.appendChild(createChipButton(time, state.selectedTimes, "time-pill"));
  });
}

function getKnownTags() {
  return [...new Set([...keywordOptions, ...meets.flatMap((meet) => meet.keywords)])];
}

function renderUserBadge() {
  hosts.me.level = state.userTier;
  userGradeBadge.className = `user-grade user-grade--${state.userTier.toLowerCase()}`;
  userGradeBadge.innerHTML = `<span>내 등급</span><strong>${state.userTier}</strong>`;
}

function renderInterestChips() {
  interestChips.innerHTML = "";
  const chips = [...state.selectedKeywords, ...state.selectedTimes];
  const fallback = document.createElement("button");
  fallback.type = "button";
  fallback.className = "filter-chip";
  if (!state.activeFilter) {
    fallback.classList.add("active");
  }
  fallback.textContent = "전체";
  fallback.addEventListener("click", () => {
    state.activeFilter = null;
    renderInterestChips();
    renderMeets();
  });
  interestChips.appendChild(fallback);

  chips.forEach((chip) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    if (state.activeFilter === chip) {
      button.classList.add("active");
    }
    button.textContent = chip;
    button.addEventListener("click", () => {
      state.activeFilter = state.activeFilter === chip ? null : chip;
      renderInterestChips();
      renderMeets();
    });
    interestChips.appendChild(button);
  });
}

function renderTagCatalog() {
  const fragment = document.createDocumentFragment();

  getKnownTags().forEach((tag) => {
    const row = document.createElement("div");
    row.className = "tag-row";
    const isSelected = state.selectedKeywords.has(tag);
    row.innerHTML = `
      <button class="filter-chip ${state.activeFilter === tag ? "active" : ""}" type="button">${tag}</button>
      <button class="meet-card__button meet-card__button--ghost tag-row__action" type="button">
        ${isSelected ? "관심사 제거" : "내 관심사 추가"}
      </button>
    `;
    const [filterButton, actionButton] = row.querySelectorAll("button");
    filterButton.addEventListener("click", () => {
      state.activeFilter = state.activeFilter === tag ? null : tag;
      renderInterestChips();
      renderMeets();
      closeSheets();
    });
    actionButton.addEventListener("click", () => {
      if (state.selectedKeywords.has(tag)) {
        state.selectedKeywords.delete(tag);
      } else {
        state.selectedKeywords.add(tag);
      }
      renderPickers();
      renderInterestChips();
      renderSummary();
      renderTagCatalog();
    });
    fragment.appendChild(row);
  });

  tagCatalog.replaceChildren(fragment);
}

function renderSummary() {
  const totalJoined = meets.reduce((acc, meet) => acc + meet.joined, 0);
  const stats = [
    { label: "활성 벙개", value: `${meets.length}개` },
    { label: "총 참여 인원", value: `${totalJoined}명` },
    { label: "관심 알림", value: `${state.selectedKeywords.size + state.selectedTimes.size}개` },
    { label: "등급 상승 기회", value: "오늘 4회" },
  ];

  const fragment = document.createDocumentFragment();
  stats.forEach((stat) => {
    const item = document.createElement("div");
    item.className = "stat-pill";
    item.innerHTML = `<span>${stat.label}</span><strong>${stat.value}</strong>`;
    fragment.appendChild(item);
  });
  summaryStrip.replaceChildren(fragment);
}

function getTierClass(level) {
  if (level === "WHITE") return "tier-white";
  if (level === "YELLOW") return "tier-yellow";
  return "tier-red";
}

function getFilteredMeets() {
  return meets
    .filter((meet) => {
      const host = hosts[meet.hostId];
      const queryBase =
        `${meet.title} ${meet.location} ${meet.time} ${meet.keywords.join(" ")} ${host.name} ${host.intro}`.toLowerCase();
      const matchesSearch = state.search.trim()
        ? queryBase.includes(state.search.trim().toLowerCase())
        : true;
      const matchesFilter = state.activeFilter
        ? meet.keywords.includes(state.activeFilter) ||
          meet.time.includes(state.activeFilter) ||
          meet.location.includes(state.activeFilter)
        : true;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => hosts[b.hostId].score - hosts[a.hostId].score);
}

function createMeetCard(meet) {
  const host = hosts[meet.hostId];
  const isJoined = state.joinedMeetIds.has(meet.id);
  const card = document.createElement("article");
  card.className = "meet-card";
  card.dataset.meetId = String(meet.id);
  card.innerHTML = `
      <button class="host-avatar" type="button" aria-label="${host.name} 프로필 보기">${host.name[0]}</button>
      <div class="meet-card__photo" style="background-image: ${meet.image};">
        <div class="meet-card__overlay">
          <p class="eyebrow">${host.level} HOST</p>
          <h4 class="meet-card__title">${meet.title}</h4>
          <p class="meet-card__meta">${meet.location}<br />${meet.time} · ${meet.joined}/${meet.capacity}명</p>
        </div>
      </div>
      <div class="meet-card__bar ${getTierClass(host.level)}">
        <div class="meet-card__chips">${meet.keywords.map((keyword) => `<span>${keyword}</span>`).join("")}</div>
        <div class="meet-card__actions">
          <button class="meet-card__button meet-card__button--ghost" type="button">설명 보기</button>
          <button class="meet-card__button meet-card__button--solid" type="button">${isJoined ? "취소하기" : "참여하기"}</button>
        </div>
      </div>
    `;

  const [avatarButton, detailButton, joinButton] = card.querySelectorAll("button");
  avatarButton.addEventListener("click", () => openProfile(host));
  detailButton.addEventListener("click", () => openDetail(meet));
  joinButton.addEventListener("click", () => toggleJoinMeet(meet.id));

  return card;
}

function renderMeets() {
  const filtered = getFilteredMeets();
  const fragment = document.createDocumentFragment();

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML =
      "<strong>조건에 맞는 디자인과 벙개가 아직 없어요.</strong><p>야작, 크리틱, 전시 준비처럼 다른 키워드로 넓혀서 다시 확인해보세요.</p>";
    fragment.appendChild(empty);
    meetGrid.replaceChildren(fragment);
    return;
  }

  filtered.forEach((meet) => {
    fragment.appendChild(createMeetCard(meet));
  });

  meetGrid.replaceChildren(fragment);
}

function toggleJoinMeet(meetId) {
  const targetMeet = meets.find((meet) => meet.id === meetId);
  if (!targetMeet) return;

  if (state.joinedMeetIds.has(meetId)) {
    state.joinedMeetIds.delete(meetId);
    meets = meets.map((meet) =>
      meet.id === meetId ? { ...meet, joined: Math.max(0, meet.joined - 1) } : meet
    );
  } else if (targetMeet.joined < targetMeet.capacity) {
    state.joinedMeetIds.add(meetId);
    meets = meets.map((meet) => (meet.id === meetId ? { ...meet, joined: meet.joined + 1 } : meet));
  }

  renderSummary();
  renderMeets();

  const detailMeet = meets.find((meet) => meet.id === meetId);
  if (!detailSheet.classList.contains("hidden") && detailMeet) {
    openDetail(detailMeet);
  }
}

function openSheet(sheet) {
  detailScrim.classList.remove("hidden");
  sheet.classList.remove("hidden");
  sheet.setAttribute("aria-hidden", "false");
}

function closeSheets() {
  detailScrim.classList.add("hidden");
  state.activeDetailMeetId = null;
  [detailSheet, profileSheet, createSheet, tagsSheet].forEach((sheet) => {
    sheet.classList.add("hidden");
    sheet.setAttribute("aria-hidden", "true");
  });
}

function openDetail(meet) {
  const host = hosts[meet.hostId];
  const isJoined = state.joinedMeetIds.has(meet.id);
  state.activeDetailMeetId = meet.id;
  detailContent.innerHTML = `
    <div class="detail-panel">
      <div class="detail-hero" style="background-image: ${meet.image};">
        <div class="detail-hero__content">
          <p class="eyebrow">${host.level} HOST</p>
          <h3>${meet.title}</h3>
          <p class="detail-copy">${meet.location} · ${meet.time}</p>
        </div>
      </div>
      <p class="detail-copy">${meet.description}</p>
      <div class="metric-row">
        <div class="metric">최대 인원 ${meet.capacity}명</div>
        <div class="metric">현재 참여 ${meet.joined}명</div>
        <div class="metric">호스트 ${host.name}</div>
      </div>
      <div class="badge-row">
        ${meet.keywords.map((keyword) => `<div class="badge">#${keyword}</div>`).join("")}
      </div>
      <div class="metric">${meet.proofHint}</div>
      <button class="primary-button" type="button" id="detailJoinButton">${isJoined ? "취소하기" : "참여하기"}</button>
    </div>
  `;
  detailContent.querySelector("#detailJoinButton").addEventListener("click", () => {
    toggleJoinMeet(meet.id);
  });
  profileSheet.classList.add("hidden");
  createSheet.classList.add("hidden");
  tagsSheet.classList.add("hidden");
  openSheet(detailSheet);
}

function openProfile(host) {
  profileContent.innerHTML = `
    <div class="profile-panel">
      <div>
        <p class="eyebrow">${host.level} HOST PROFILE</p>
        <h3>${host.name}</h3>
        <p class="profile-copy">${host.intro}</p>
      </div>
      <div class="badge-row">
        ${host.badges.map((badge) => `<div class="badge">${badge}</div>`).join("")}
      </div>
      <div>
        <p class="eyebrow">모임 인증</p>
        <div class="badge-row">
          ${host.proofs.map((proof) => `<div class="badge">${proof}</div>`).join("")}
        </div>
      </div>
      <div>
        <p class="eyebrow">모임 리뷰</p>
        <div class="review-list">
          ${host.reviews.map((review) => `<div class="review-card"><strong>${host.name} 후기</strong>${review}</div>`).join("")}
        </div>
      </div>
    </div>
  `;
  detailSheet.classList.add("hidden");
  createSheet.classList.add("hidden");
  tagsSheet.classList.add("hidden");
  openSheet(profileSheet);
}

function requestNotificationPermission() {
  if (!("Notification" in window)) {
    alert("이 브라우저는 알림을 지원하지 않아요.");
    return;
  }

  Notification.requestPermission().then((permission) => {
    if (permission === "granted") {
      if ("setAppBadge" in navigator) {
        navigator.setAppBadge(3).catch(() => {});
      }
      alert("디자인과 관심 키워드 기반 벙개 알림이 활성화됐어요.");
    }
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register(`./sw.js?v=${Date.now()}`, { updateViaCache: "none" })
      .then(async (registration) => {
        await registration.update().catch(() => {});

        if (navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({ type: "CLEAR_LOCAL_CACHES" });
        }
      })
      .catch(() => {});
  }
}

function completeOnboarding() {
  onboarding.classList.add("hidden");
  app.classList.remove("hidden");
  requestNotificationPermission();
  renderInterestChips();
  renderSummary();
  renderMeets();
}

function openCreateSheet() {
  detailSheet.classList.add("hidden");
  profileSheet.classList.add("hidden");
  tagsSheet.classList.add("hidden");
  renderCreateKeywordTags();
  renderKeywordSuggestions();
  openSheet(createSheet);
}

function openTagsSheet() {
  detailSheet.classList.add("hidden");
  profileSheet.classList.add("hidden");
  createSheet.classList.add("hidden");
  renderTagCatalog();
  openSheet(tagsSheet);
}

function syncCreateKeywordsInput() {
  createKeywordsInput.value = state.createKeywords.join(",");
  createKeywordsInput.setCustomValidity(state.createKeywords.length > 0 ? "" : "키워드를 하나 이상 추가해주세요.");
}

function addCreateKeyword(keyword) {
  const value = keyword.trim();
  if (!value || state.createKeywords.includes(value)) return;
  state.createKeywords = [...state.createKeywords, value];
  renderCreateKeywordTags();
  renderKeywordSuggestions();
}

function removeCreateKeyword(keyword) {
  state.createKeywords = state.createKeywords.filter((item) => item !== keyword);
  renderCreateKeywordTags();
  renderKeywordSuggestions();
}

function renderCreateKeywordTags() {
  const fragment = document.createDocumentFragment();

  state.createKeywords.forEach((keyword) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip active";
    chip.textContent = `#${keyword}`;
    chip.addEventListener("click", () => removeCreateKeyword(keyword));
    fragment.appendChild(chip);
  });

  selectedKeywordTags.replaceChildren(fragment);
  syncCreateKeywordsInput();
}

function renderKeywordSuggestions() {
  const query = keywordSearchInput.value.trim().toLowerCase();
  const suggestions = getKnownTags()
    .filter((tag) => !state.createKeywords.includes(tag))
    .filter((tag) => (query ? tag.toLowerCase().includes(query) : true))
    .slice(0, 6);

  if (query && !suggestions.some((tag) => tag.toLowerCase() === query)) {
    suggestions.unshift(keywordSearchInput.value.trim());
  }

  if (suggestions.length === 0 || (!query && state.createKeywords.length > 0)) {
    keywordSuggestions.classList.add("hidden");
    keywordSuggestions.replaceChildren();
    return;
  }

  const fragment = document.createDocumentFragment();
  suggestions.forEach((tag, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "keyword-suggestion";
    option.textContent = index === 0 && tag.toLowerCase() === query ? `#${tag} 추가` : `#${tag}`;
    option.addEventListener("click", () => {
      addCreateKeyword(tag);
      keywordSearchInput.value = "";
      keywordSuggestions.classList.add("hidden");
    });
    fragment.appendChild(option);
  });
  keywordSuggestions.replaceChildren(fragment);
  keywordSuggestions.classList.remove("hidden");
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function randomHostId() {
  const hostIds = Object.keys(hosts).filter((id) => id !== "me");
  return pick(hostIds);
}

function buildMeetDescription(activityLead, hangoutTitle, building, food, delivery, department) {
  return `${building} 근처에서 ${activityLead} 분위기로 가볍게 모이는 번개예요. 중간에 ${food} 들르거나 ${delivery} 시킬 수도 있고, ${department.label} 친구들이 자주 합류하는 편입니다. ${hangoutTitle} 느낌으로 편하게 들어오면 돼요.`;
}

function createRandomMeet() {
  const hostId = randomHostId();
  const host = hosts[hostId];
  const department = pick(departmentData);
  const spot = pick(campusSpots);
  const food = pick(foodSpots);
  const delivery = pick(deliveryFoods);
  const activity = pick(activityTemplates);
  const lead = pick(activity.title);
  const follow = pick(activity.follow);
  const hour = randomBetween(10, 23);
  const minute = String(randomBetween(0, 59)).padStart(2, "0");
  const capacity = randomBetween(4, 10);
  const joined = randomBetween(1, Math.max(1, capacity - 1));
  const selectedKeywords = [...new Set([pick(activity.keywords), pick(activity.keywords), pick(keywordOptions), pick(timeOptions)])].slice(0, 3);
  const buildingLabel = department.building.includes("층") ? department.building : `${department.building}`;
  const title = `${buildingLabel} ${lead} ${follow}`;
  const proofBase = pick(activity.proof);

  return {
    id: Date.now() + Math.floor(Math.random() * 10000),
    title,
    location: spot,
    time: hour < 12 ? `오늘 오전 ${hour}:${minute}` : `오늘 ${hour}:${minute}`,
    capacity,
    joined,
    keywords: selectedKeywords,
    hostId,
    description: buildMeetDescription(lead, follow, buildingLabel, food, delivery, department),
    proofHint: `${proofBase}이나 ${food} 인증 업로드 시 참여 멤버 등급 상승`,
    image: buildImage(`${department.short} ${food.slice(0, 6)}`.toUpperCase(), host.level === "RED" ? "#ffb800" : host.level === "YELLOW" ? "#fff1ab" : "#ffd447"),
  };
}

function fillMeetPool() {
  while (meets.length < 6) {
    meets = [createRandomMeet(), ...meets];
  }

  if (meets.length > 9) {
    const pinned = meets.filter((meet) => state.joinedMeetIds.has(meet.id));
    const floating = meets.filter((meet) => !state.joinedMeetIds.has(meet.id)).slice(0, Math.max(0, 9 - pinned.length));
    meets = [...pinned, ...floating].slice(0, 9);
  }
}

function scheduleLiveMeetCycle() {
  if (state.liveMeetTimerId) {
    window.clearTimeout(state.liveMeetTimerId);
  }
  state.liveMeetTimerId = window.setTimeout(runLiveMeetCycle, randomBetween(10000, 60000));
}

function runLiveMeetCycle() {
  const sheetOpen =
    !detailSheet.classList.contains("hidden") ||
    !profileSheet.classList.contains("hidden") ||
    !createSheet.classList.contains("hidden");

  if (document.hidden || onboarding && !onboarding.classList.contains("hidden") || sheetOpen) {
    scheduleLiveMeetCycle();
    return;
  }

  if (meets.length <= 6) {
    meets = [createRandomMeet(), ...meets];
  } else if (meets.length >= 9) {
    const closable = meets.filter((meet) => !state.joinedMeetIds.has(meet.id));
    if (closable.length > 0) {
      const closingMeet = closable[Math.floor(Math.random() * closable.length)];
      meets = meets.filter((meet) => meet.id !== closingMeet.id);
    }
  } else if (Math.random() < 0.5) {
    meets = [createRandomMeet(), ...meets];
  } else {
    const closable = meets.filter((meet) => !state.joinedMeetIds.has(meet.id));
    if (closable.length > 0) {
      const closingMeet = closable[Math.floor(Math.random() * closable.length)];
      meets = meets.filter((meet) => meet.id !== closingMeet.id);
    }
  }

  renderSummary();
  renderMeets();

  if (!detailSheet.classList.contains("hidden")) {
    const activeMeet = meets.find((meet) => meet.id === state.activeDetailMeetId);
    if (activeMeet) {
      openDetail(activeMeet);
    } else {
      closeSheets();
    }
  }

  scheduleLiveMeetCycle();
}

document.getElementById("completeOnboarding").addEventListener("click", completeOnboarding);
document.getElementById("skipOnboarding").addEventListener("click", () => {
  onboarding.classList.add("hidden");
  app.classList.remove("hidden");
  renderInterestChips();
  renderSummary();
  renderMeets();
});
document.getElementById("clearKeywords").addEventListener("click", () => {
  state.selectedKeywords.clear();
  renderPickers();
});
document.getElementById("clearTimes").addEventListener("click", () => {
  state.selectedTimes.clear();
  renderPickers();
});
document.getElementById("openTagsSheet").addEventListener("click", openTagsSheet);
document.getElementById("notifyButton").addEventListener("click", requestNotificationPermission);
document.getElementById("openCreateModal").addEventListener("click", openCreateSheet);
document.getElementById("closeDetailSheet").addEventListener("click", closeSheets);
document.getElementById("closeProfileSheet").addEventListener("click", closeSheets);
document.getElementById("closeCreateSheet").addEventListener("click", closeSheets);
document.getElementById("closeTagsSheet").addEventListener("click", closeSheets);
detailScrim.addEventListener("click", closeSheets);
searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderMeets();
});

keywordSearchInput.addEventListener("input", renderKeywordSuggestions);
keywordSearchInput.addEventListener("focus", renderKeywordSuggestions);
keywordSearchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    const value = keywordSearchInput.value.trim();
    if (value) {
      addCreateKeyword(value);
      keywordSearchInput.value = "";
      keywordSuggestions.classList.add("hidden");
    }
  }
});
keywordSearchInput.addEventListener("blur", () => {
  window.setTimeout(() => keywordSuggestions.classList.add("hidden"), 120);
});

document.getElementById("createForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (state.createKeywords.length === 0) {
    keywordSearchInput.focus();
    createKeywordsInput.reportValidity();
    return;
  }
  const formData = new FormData(event.currentTarget);
  const newMeet = {
    id: Date.now(),
    title: formData.get("title"),
    location: formData.get("location"),
    time: formData.get("time"),
    capacity: Number(formData.get("capacity")),
    joined: 1,
    keywords: [...state.createKeywords],
    hostId: "me",
    description: formData.get("description"),
    proofHint: "모임 인증 업로드 시 참여 멤버 전원 등급 상승",
    image: buildImage("NEW STUDIO", "#fff1ab"),
  };

  meets = [newMeet, ...meets];
  state.joinedMeetIds.add(newMeet.id);
  state.createKeywords = [];
  keywordSearchInput.value = "";
  renderCreateKeywordTags();
  fillMeetPool();
  event.currentTarget.reset();
  closeSheets();
  renderTagCatalog();
  renderSummary();
  renderMeets();
});

fillMeetPool();
renderPickers();
renderUserBadge();
renderCreateKeywordTags();
renderSummary();
renderInterestChips();
renderMeets();
app.classList.add("hidden");
registerServiceWorker();
scheduleLiveMeetCycle();
