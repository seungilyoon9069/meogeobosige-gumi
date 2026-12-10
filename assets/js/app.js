(() => {
  "use strict";

  /* Always start at top and keep URL clean without #hash jumps */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo(0, 0);
  window.addEventListener("load", () => window.scrollTo(0, 0));

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      if (href === "#top") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const TEL = "010-2900-5551";
  const TEL_HREF = "tel:010-2900-5551";
  const SMS_HREF = "sms:010-2900-5551";

  /* ---------- sticky header ---------- */
  const head = document.getElementById("siteHead");
  const onScroll = () => {
    if (head) head.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = mobileMenu.hidden;
      mobileMenu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileMenu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- smooth anchor offset ---------- */
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", id);
  });

  /* ---------- reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    ".sec-head, .product, .store-fig, .store-copy, .order-steps, .order-aside, .cert, .kitchen-card, .faq-list, .bot"
  );
  if ("IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    revealTargets.forEach((el) => io.observe(el));
  }

  /* ---------- product detail data ---------- */
  const DETAILS = {
    snow: {
      name: "러시아 박달대게",
      hero: "assets/img/crab-snow.jpg?v=13",
      heroAlt: "러시아 박달대게 두 마리",
      caption: "러시아 박달대게 · 매장 선별",
      kicker: "RUSSIAN SNOW CRAB · 러시아 박달대게",
      title: "껍데기가 아니라,<br>살을 삽니다.",
      lead:
        "마가단·프리모리 제철 러시아 박달대게입니다. 배딱지가 단단하고 다리에 탄력이 느껴지는 개체만 골라, 살이 꽉 찬 것만 매장에서 선별해 드립니다.",
      meta: [
        ["원산지", "러시아 마가단·프리모리"],
        ["선별 기준", "수율 80% 이상"],
        ["수령 방법", "포장 · 배달 · 택배"]
      ],
      yieldText:
        "껍데기만 무거운 게는 보내지 않습니다. 매장 수조에서 배딱지와 다리 탄력을 확인하고, 다리 살이 80% 이상 꽉 찬 개체만 골라 손질합니다.",
      yieldImg: "assets/img/leg-meat.jpg?v=13",
      yieldImgAlt: "꽉 찬 대게 다리 살 단면",
      yieldCards: [
        ["assets/img/yield-shell.jpg?v=13", "집게발 통살 & 고소한 게딱지 내장"],
        ["assets/img/tank.jpg?v=19", "위생 선별 · 입고 작업 공정"]
      ],
      recs: [
        ["2인", "1~1.5kg"],
        ["3~4인", "2~2.5kg"],
        ["5~6인", "3kg+"]
      ],
      steps: [
        ["STEP 01 · 15분", "찬물에 담그기", "배가 위로 가게 뒤집어 수돗물에 10~15분 담가 주세요."],
        ["STEP 02 · 배 위로", "끓기 시작 후 15~20분", "물에 닿지 않게 찜판 위에 배가 위로 가도록 올리고 찌세요."],
        ["STEP 03 · 5분 뜸", "뜸 들이고 바로 식사", "불을 끄고 5분 뜸을 들이면 촉촉한 살이 완성됩니다."]
      ],
      cookNote:
        "가위로 다리 마디를 따라 세로로 잘라내면 통살이 쏙 빠집니다. 남은 게딱지 내장은 버리지 말고 볶음밥에 꼭 쓰세요."
    },
    red: {
      name: "동해안 홍게",
      hero: "assets/img/crab-red.jpg?v=13",
      heroAlt: "동해안 홍게",
      caption: "동해안 홍게 · 당일 선별",
      kicker: "EAST SEA RED CRAB · 동해안 홍게",
      title: "한 마리만 쪄도<br>상이 휘는 가성비.",
      lead:
        "동해안에서 올라온 홍게입니다. 대게·킹크랩보다 부담 없는 가격에 달큰한 육즙과 진한 게딱지 내장을 온 가족이 배부르게 즐기실 수 있습니다.",
      meta: [
        ["원산지", "강원 동해안"],
        ["선별 기준", "수율 80% 이상"],
        ["수령 방법", "포장 · 배달 · 택배"]
      ],
      yieldText:
        "홍게는 크기보다 살의 충실도가 중요합니다. 다리에 탄력이 있고 게딱지가 단단한 개체만 골라, 껍데기만 무거운 게는 보내지 않습니다.",
      yieldImg: "assets/img/live-crab.jpg?v=13",
      yieldImgAlt: "생물 홍게",
      yieldCards: [
        ["assets/img/yield-leg.jpg?v=13", "달큰한 육즙이 살아 있는 다리 살"],
        ["assets/img/yield-shell.jpg?v=13", "진한 게딱지 내장은 볶음밥으로"]
      ],
      recs: [
        ["2~3인", "2kg"],
        ["3~4인", "3kg"],
        ["대가족", "4~5kg"]
      ],
      steps: [
        ["STEP 01 · 15분", "찬물에 짠기 빼기", "수돗물에 15분 담가 두면 짠기가 살짝 빠져 더 맛있습니다."],
        ["STEP 02 · 배 위로", "끓기 시작 후 15분", "배가 하늘로 가게 올리고 끓기 시작하면 15분 정도 찌세요."],
        ["STEP 03 · 5분 뜸", "뜸 들이고 한 상", "불을 끄고 5분 뜸을 들이면 육즙이 꽉 차오릅니다."]
      ],
      cookNote:
        "홍게는 살이 부드러워 오래 찌면 오히려 퍼집니다. 시간을 지켜 찌고, 남은 다리는 라면 국물에 넣으면 좋습니다."
    },
    king: {
      name: "레드킹크랩",
      hero: "assets/img/crab-king.jpg?v=13",
      heroAlt: "레드킹크랩 찜",
      caption: "레드킹크랩 · 특대 선별",
      kicker: "RED KING CRAB · 레드킹크랩",
      title: "입안 가득 차오르는<br>압도적 통살.",
      lead:
        "러시아 직수입 레드킹크랩 중 특대 개체만 준비합니다. 묵직한 다리마다 단맛 나는 통살이 꽉 들어찬 정품으로, 손님상과 선물에 가장 많이 찾습니다.",
      meta: [
        ["원산지", "러시아"],
        ["선별 기준", "특대 · 통살"],
        ["수령 방법", "포장 · 배달 · 택배"]
      ],
      yieldText:
        "킹크랩은 크기만 보면 실망할 수 있습니다. 다리 굵기와 껍데기 안쪽 살의 충실도까지 확인한 개체만 골라 매장에서 손질합니다.",
      yieldImg: "assets/img/yield-claw.jpg?v=13",
      yieldImgAlt: "킹크랩 집게발 통살",
      yieldCards: [
        ["assets/img/yield-leg.jpg?v=13", "묵직한 다리마다 꽉 찬 통살"],
        ["assets/img/tank.jpg?v=13", "매장에서 직접 확인하는 특대 개체"]
      ],
      recs: [
        ["2인", "2~2.5kg"],
        ["3~4인", "3~3.5kg"],
        ["대가족", "3.5kg+"]
      ],
      steps: [
        ["STEP 01 · 자숙", "찜기에 5~7분 데우기", "이미 쪄서 준비한 자숙은 찜기에 5~7분만 데우면 됩니다."],
        ["STEP 02 · 생물", "찬물 15분 + 20~25분", "생물은 찬물에 15분 담근 뒤 배가 위로 가게 20~25분 찌세요."],
        ["STEP 03 · 손질", "가위로 세로 손질", "다리 마디를 따라 가위로 세로로 잘라내면 통살이 쏙 빠집니다."]
      ],
      cookNote:
        "킹크랩은 살이 두꺼워 속까지 데우는 것이 중요합니다. 자숙은 데우기만 하고, 생물은 찌는 시간을 충분히 주세요."
    }
  };

  const PHONE_LINKS = `
    <a class="btn btn-primary" href="${TEL_HREF}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3c0 1.1-.9 2-2 2A16.5 16.5 0 0 1 4.5 5.5c0-1.1.9-2 2-2z"/></svg>
      ${TEL} 전화 주문
    </a>
    <a class="btn btn-line" href="${SMS_HREF}">문자로 문의</a>
  `;

  function detailHTML(id) {
    const d = DETAILS[id];
    const meta = d.meta
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
    const cards = d.yieldCards
      .map(([img, cap]) => `<figure class="dt-card"><img src="${img}" alt="${cap}" loading="lazy"><p>${cap}</p></figure>`)
      .join("");
    const recs = d.recs
      .map(([who, w]) => `<div class="dt-pill"><span>${who}</span><strong>${w}</strong></div>`)
      .join("");
    const steps = d.steps
      .map(([n, t, x]) => `<div class="dt-step"><span>${n}</span><strong>${t}</strong><p>${x}</p></div>`)
      .join("");

    return `
      <div class="dt">
        <figure class="dt-hero">
          <img src="${d.hero}" alt="${d.heroAlt}">
          <figcaption>${d.caption}</figcaption>
        </figure>

        <div class="dt-intro">
          <p class="dt-kicker">${d.kicker}</p>
          <h4 class="dt-title">${d.title}</h4>
          <p class="dt-lead">${d.lead}</p>
          <dl class="dt-meta">${meta}</dl>
        </div>

        <section class="dt-sec">
          <p class="dt-num">01 · YIELD 80%</p>
          <h5 class="dt-h">수율 80%, 숫자가 아니라 꽉 찬 살입니다</h5>
          <p>${d.yieldText}</p>
          <img class="dt-wide" src="${d.yieldImg}" alt="${d.yieldImgAlt}" loading="lazy">
          <div class="dt-two">${cards}</div>
          <div class="dt-note">
            <h6>수율 80% 미만이면 100% 환불</h6>
            <p>수령 당일 ${TEL}로 연락 주시면 확인 후 100% 환불 또는 재발송해 드립니다. 사진 한 장이면 충분합니다.</p>
          </div>
        </section>

        <section class="dt-sec dt-sec-tint">
          <p class="dt-num">02 · LIVE OR STEAMED</p>
          <h5 class="dt-h">생물로 받을까, 자숙으로 받을까</h5>
          <p>집에서 직접 찌는 재미를 원하시면 생물, 바로 편하게 드시려면 매장에서 쪄 드리는 자숙을 선택하세요.</p>
          <div class="dt-two">
            <div class="dt-compare">
              <h6>생물 · 활게</h6>
              <ul>
                <li>수령한 뒤 직접 쪄서 먹는 맛</li>
                <li>이동 중 기절·감량 10~15% 있을 수 있음</li>
                <li>아이스박스 냉장 포장으로 발송</li>
              </ul>
            </div>
            <div class="dt-compare">
              <h6>자숙 · 매장에서 찜</h6>
              <ul>
                <li>매장에서 딱 맞게 쪄서 준비</li>
                <li>찜기에 3~5분만 데우면 바로 식사</li>
                <li>손님상·가족 모임에 편리</li>
              </ul>
            </div>
          </div>
          <div class="dt-note">
            <h6>찜하면 무게가 자연스럽게 줄어듭니다</h6>
            <p>열을 가하면 수분이 빠져 20~30% 정도 무게가 줄어듭니다. 같은 무게라면 생물이 더 무겁게 느껴지는 이유입니다.</p>
            <table class="dt-table">
              <tr><td>생물 1kg 선별</td><td>찜 후 약 700~800g</td></tr>
              <tr><td>생물 2kg 선별</td><td>찜 후 약 1.4~1.6kg</td></tr>
              <tr><td>생물 3kg 선별</td><td>찜 후 약 2.1~2.4kg</td></tr>
            </table>
          </div>
          <div class="dt-pills">${recs}</div>
        </section>

        <section class="dt-sec">
          <p class="dt-num">03 · HOW TO COOK</p>
          <h5 class="dt-h">집에서도 실패 없이 찌는 법</h5>
          <div class="dt-steps">${steps}</div>
          <p>${d.cookNote}</p>
        </section>

        <section class="dt-sec dt-sec-tint">
          <p class="dt-num">04 · TABLE</p>
          <h5 class="dt-h">마지막 한 입까지 맛있게</h5>
          <div class="dt-three">
            <figure class="dt-card"><img src="assets/img/fried-rice.jpg?v=13" alt="게딱지 볶음밥" loading="lazy"><p>게딱지 볶음밥 — 내장을 버리지 마세요</p></figure>
            <figure class="dt-card"><img src="assets/img/ramen.jpg?v=13" alt="얼큰한 게 라면" loading="lazy"><p>얼큰한 게 라면 — 남은 다리로 국물</p></figure>
            <figure class="dt-card"><img src="assets/img/leg-meat.jpg?v=13" alt="다리 살" loading="lazy"><p>가위로 세로 손질하면 통살이 쏙</p></figure>
          </div>
        </section>

        <section class="dt-sec">
          <p class="dt-num">05 · RECEIVE &amp; KEEP</p>
          <h5 class="dt-h">받으신 뒤 이렇게 확인해 주세요</h5>
          <div class="dt-two">
            <figure class="dt-card"><img src="assets/img/pack.jpg?v=13" alt="아이스박스 냉장 포장" loading="lazy"><p>아이스박스 냉장 포장 · 당일 손질 출고</p></figure>
            <div class="dt-compare">
              <h6>수령 · 보관 안내</h6>
              <ul>
                <li>수령 당일 바로 확인해 주세요.</li>
                <li>남은 게는 랩으로 밀봉해 냉장 1~2일.</li>
                <li>찐 뒤 냉동하면 2~3주까지 보관 가능.</li>
                <li>도서·산간은 선도상 발송이 제한될 수 있습니다.</li>
              </ul>
            </div>
          </div>
          <div class="dt-promise">
            <div><span>01</span><strong>매일 시세 안내</strong></div>
            <div><span>02</span><strong>수령 당일 접수</strong></div>
            <div><span>03</span><strong>100% 환불·재발송</strong></div>
          </div>
        </section>

        <div class="dt-cert">
          <strong>보장 수율 80%, 미달 시 100% 전액 환불</strong>
          <p>매장에서 직접 선별한 개체만 보내드립니다. 수령 당일 연락 주시면 확인 후 책임지고 처리해 드립니다.</p>
          <small>먹어보시게 · 대표 방은미 · ${TEL}</small>
        </div>
      </div>
    `;
  }

  /* ---------- modal ---------- */
  const modal = document.getElementById("detailModal");
  const modalBody = document.getElementById("detailBody");
  const modalFoot = document.getElementById("detailFoot");
  const modalTitle = document.getElementById("detailTitle");
  let lastFocus = null;

  function openDetail(id) {
    const d = DETAILS[id];
    if (!d || !modal) return;
    lastFocus = document.activeElement;
    modalTitle.textContent = `${d.name} 상세`;
    modalBody.innerHTML = detailHTML(id);
    modalFoot.innerHTML = `${PHONE_LINKS}<p class="foot-note">가격은 매일 시세에 따라 달라집니다.</p>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalBody.scrollTop = 0;
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeDetail() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-detail]").forEach((el) => {
    el.addEventListener("click", () => openDetail(el.dataset.detail));
  });

  document.querySelectorAll('[data-close="detailModal"]').forEach((b) => {
    b.addEventListener("click", closeDetail);
  });
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDetail();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeDetail();
  });

  /* ---------- Q&A bot ---------- */
  const botLog = document.getElementById("botLog");
  const botForm = document.getElementById("botForm");
  const botInput = document.getElementById("botInput");
  const botChips = document.getElementById("botChips");

  function answer(raw) {
    const q = (raw || "").trim();
    if (!q) return "";

    if (/위치|주소|어디|지도|주차|찾아|오시는|네이버|카카오/.test(q)) {
      return `매장은 <strong>경상북도 구미시 고아읍 들성로 127</strong>, 들성공원 인근입니다. 원호프루지오 인근 하늘어린이공원 공영주차장을 24시간 무료로 쓰실 수 있어요. 방문 전 <a href="${TEL_HREF}">${TEL}</a>로 오늘 물량을 확인하시면 좋습니다.`;
    }
    if (/시세|가격|얼마|비싸|금액|원/.test(q)) {
      return `수산물은 매일 들어오는 물량에 따라 시세가 달라집니다. <a href="${TEL_HREF}">${TEL}</a>로 전화·문자 주시면 오늘 시세를 바로 안내해 드립니다. 인원과 중량을 알려주시면 맞춰 추천해 드려요.`;
    }
    if (/포장|배달|택배|수령|배송|받|가져/.test(q)) {
      return `매장 방문 포장, 구미 인근 배달, 전국 아이스박스 택배 모두 가능합니다. 배달 가능 지역과 시간대, 택배 출고 일정은 <a href="${TEL_HREF}">${TEL}</a>로 확인해 주세요.`;
    }
    if (/생물|자숙|찜|차이|데우|데워|활게/.test(q)) {
      return `<strong>생물</strong>은 직접 쪄서 먹는 맛이 있고, 이동 중 기절·감량(10~15%)이 있을 수 있습니다. <strong>자숙</strong>은 매장에서 쪄서 준비해 드려 찜기에 3~5분만 데우면 됩니다. 바로 드실 거라면 자숙을 추천합니다.`;
    }
    if (/수율|환불|보장|교환|빈|살이|보상/.test(q)) {
      return `수율 80% 이상 개체만 선별해 보내드립니다. 수령 당일 <a href="${TEL_HREF}">${TEL}</a>로 연락 주시면 확인 후 <strong>100% 환불 또는 재발송</strong>으로 처리해 드립니다.`;
    }
    if (/보관|냉동|냉장|남은|해동|다음날/.test(q)) {
      return `수령 당일 드시는 것이 가장 좋습니다. 남은 게는 랩으로 밀봉해 냉장 1~2일, 찐 뒤 냉동하면 2~3주까지 보관할 수 있습니다.`;
    }
    if (/단체|식당|대량|업체|납품/.test(q)) {
      return `단체·식당 주문도 가능합니다. 수량과 필요한 날짜를 알려주시면 물량과 시세를 확인해 안내해 드립니다. <a href="${TEL_HREF}">${TEL}</a>로 연락 주세요.`;
    }
    if (/홍게|대게|킹크랩|추천|선물|뭐가|어떤/.test(q)) {
      return `가족 식사와 가성비는 <strong>동해안 홍게</strong>, 살이 꽉 찬 대표 품목은 <strong>러시아 박달대게</strong>, 손님상·선물은 <strong>레드킹크랩</strong>을 추천합니다. 오늘 상태가 좋은 품목은 전화로 바로 알려드려요.`;
    }
    if (/영업|몇시|언제|문여|시간/.test(q)) {
      return `매장 운영 시간과 오늘 물량은 <a href="${TEL_HREF}">${TEL}</a>로 전화·문자 주시면 바로 안내해 드립니다. 방문 전 확인하시면 헛걸음하지 않으세요.`;
    }
    return `문의 감사합니다. 매일 시세와 재고, 포장·배달·택배 안내는 <a href="${TEL_HREF}">${TEL}</a>로 전화·문자 주시면 가장 정확하게 안내해 드립니다.`;
  }

  function ask(text) {
    if (!botLog) return;
    const q = (text || "").trim();
    if (!q) return;
    const user = document.createElement("div");
    user.className = "bot-msg is-user";
    user.textContent = q;
    botLog.appendChild(user);
    botLog.scrollTop = botLog.scrollHeight;
    window.setTimeout(() => {
      const bot = document.createElement("div");
      bot.className = "bot-msg is-bot";
      bot.innerHTML = answer(q);
      botLog.appendChild(bot);
      botLog.scrollTop = botLog.scrollHeight;
    }, 280);
  }

  if (botForm) {
    botForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = botInput ? botInput.value : "";
      if (botInput) botInput.value = "";
      ask(value);
    });
  }
  if (botChips) {
    botChips.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => ask(b.dataset.q || b.textContent));
    });
  }

  /* ---------- hero auto slider ---------- */
  const heroSlider = document.getElementById("heroSlider");
  if (heroSlider) {
    const slides = Array.from(heroSlider.querySelectorAll(".hero-slide"));
    const dots = Array.from(heroSlider.querySelectorAll(".hero-dot"));
    let idx = 0;
    let timer = null;

    function goSlide(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === idx));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    }

    function scheduleNext() {
      if (timer) clearTimeout(timer);
      const delay = idx === 0 ? 7500 : 3800;
      timer = setTimeout(() => {
        goSlide(idx + 1);
        scheduleNext();
      }, delay);
    }

    dots.forEach((d, i) => {
      d.addEventListener("click", () => {
        goSlide(i);
        scheduleNext();
      });
    });

    if (slides.length > 1) scheduleNext();
  }

  /* ---------- dispatch countdown pill ---------- */
  function updateDispatchTimer() {
    const now = new Date();
    const cutoff = 14;
    const target = new Date(now);
    const day = now.getDay();
    if (day === 0 || day === 6 || now.getHours() >= cutoff) {
      target.setDate(now.getDate() + (day === 5 ? 3 : day === 6 ? 2 : 1));
    }
    target.setHours(cutoff, 0, 0, 0);
    const diff = Math.max(0, target - now);
    const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    const textEl = document.getElementById("dispatchText");
    if (textEl) {
      const isMobile = window.innerWidth <= 880;
      const isNextDay = day === 0 || day === 6 || now.getHours() >= cutoff;
      if (isMobile) {
        textEl.innerHTML = `${isNextDay ? "다음" : "오늘"} ${cutoff}시 출고 · <strong id="dispatchTimer">${h}:${m}:${s}</strong>`;
      } else {
        textEl.innerHTML = isNextDay
          ? `다음 출고 마감(평일 ${cutoff}시) · <strong id="dispatchTimer">${h}:${m}:${s}</strong>`
          : `평일 ${cutoff}시 전 오늘 출고 · <strong id="dispatchTimer">${h}:${m}:${s}</strong>`;
      }
    }
  }
  const dispatchClose = document.getElementById("dispatchClose");
  const dispatchFloat = document.getElementById("dispatchFloat");
  if (dispatchClose && dispatchFloat) {
    dispatchClose.addEventListener("click", () => { dispatchFloat.hidden = true; });
  }
  setInterval(updateDispatchTimer, 1000);
  updateDispatchTimer();
})();
