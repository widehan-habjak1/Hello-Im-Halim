// =========================================================
// HIH Motion
// =========================================================
// 페이지의 움직임을 한곳에서 관리합니다.
//   1. 스크롤 등장: 컴포넌트마다 다른 방식으로 나타납니다 (data-motion).
//   2. 숫자 카운트: 통계 숫자가 화면에 들어오면 올라갑니다.
//   3. 스크롤 연동: 큰 배경 글자·히어로 사진·타임라인 선이 스크롤에 맞춰 움직입니다.
//   4. 마우스 반응: 카드 위에서 빛이 따라오고, 프로젝트 화면이 살짝 기울어집니다.
// 첫 화면(히어로) 등장과 페이지 전환은 CSS(hih_design.css의 Motion 부분)가 담당합니다.
// 사용자가 "동작 줄이기"를 켜 두었다면 아무것도 움직이지 않습니다.
(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    root.classList.add("motion-ready");

    // ==============================
    // 1. 스크롤 등장
    // ==============================
    // [선택자, 등장 방식]. 같은 요소가 여러 번 나오면 먼저 적힌 방식을 씁니다.
    // rise: 아래에서 위로 / heading: 커튼처럼 열림 / left·right: 옆에서 미끄러져 들어옴
    // flip: 아래에서 세워지듯 / clip: 사진이 아래부터 드러남 / zoom: 작게 시작해 커짐
    // project: 프로젝트 카드가 뒤로 누웠다가 일어남 / pop: 통통 튀며 등장 / fade: 살짝 떠오름
    const motionMap = [
        [".statement-row .eyebrow, .section-head .eyebrow, .awards-intro .eyebrow, .growth-intro .eyebrow", "fade"],
        [".statement .h2, .section-head .h2, .awards-intro .h2, .growth-intro .h2, .footer-cta .h2, .intro-copy .h2, .stacks-intro .h2, .strength-band .h2", "heading"],
        [".statement .btn, .section-head > p:not(.eyebrow), .awards-intro > p, .awards-intro .btn, .growth-intro .btn, .footer-cta .btn, .stacks-intro p", "rise"],
        [".photo-card, .portrait-card", "clip"],
        [".bento .stat, .stat-row .stat", "pop"],
        [".quote-card", "rise"],
        [".strength-card", "right"],
        [".stacks-band", "zoom"],
        [".activity-card, .trio .card", "flip"],
        [".recent-row, .journey-step, .stack-row, .trait-row", "left"],
        [".step-row, .award-row, .journey-detail", "right"],
        [".project-card", "project"],
        [".intro-copy, .how-card, .bio-form, .form-card, .archive-card, .growth-intro", "rise"],
        [".footer-tiles a", "rise"]
    ];

    const assigned = new Set();
    motionMap.forEach(([selector, type]) => {
        document.querySelectorAll(selector).forEach((element) => {
            if (assigned.has(element) || element.closest(".home-hero, .page-hero")) return;
            assigned.add(element);
            element.dataset.motion = type;
        });
    });

    // 같은 부모 안의 형제끼리는 차례대로(stagger) 나타납니다.
    // 리스트 항목(li) 안에 있는 요소는 li 순서를 기준으로 계산합니다.
    const motionItems = [...assigned];
    motionItems.forEach((element) => {
        const unit = element.parentElement?.tagName === "LI" ? element.parentElement : element;
        const siblings = [...(unit.parentElement?.children || [])];
        const order = Math.max(0, siblings.indexOf(unit));
        element.style.setProperty("--md", `${Math.min(order, 6) * 90}ms`);
    });

    const finishMotion = (element) => {
        // 등장이 끝나면 표시를 지워서 카드 원래의 hover 효과가 다시 동작하게 합니다.
        element.classList.remove("in-view");
        element.removeAttribute("data-motion");
        element.style.removeProperty("--md");
    };

    const startMotion = (element) => {
        element.classList.add("in-view");
        const delay = parseFloat(element.style.getPropertyValue("--md")) || 0;
        window.setTimeout(() => finishMotion(element), delay + 1250);
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            revealObserver.unobserve(entry.target);
            startMotion(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    // heading·clip은 clip-path로 자기 자신을 가린 채 시작합니다.
    // Chrome은 가려진 부분을 "안 보임"으로 계산하므로, 이 둘은 부모 요소가 화면에 들어오는지 봅니다.
    const clippedByParent = new Map();
    const parentObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            parentObserver.unobserve(entry.target);
            (clippedByParent.get(entry.target) || []).forEach(startMotion);
        });
    }, { threshold: 0, rootMargin: "0px 0px -12% 0px" });

    motionItems.forEach((element) => {
        const type = element.dataset.motion;
        if ((type === "heading" || type === "clip") && element.parentElement) {
            const parent = element.parentElement;
            if (!clippedByParent.has(parent)) {
                clippedByParent.set(parent, []);
                parentObserver.observe(parent);
            }
            clippedByParent.get(parent).push(element);
            return;
        }
        revealObserver.observe(element);
    });

    // ==============================
    // 2. 숫자 카운트
    // ==============================
    // "11+"처럼 숫자 뒤의 글자는 그대로 두고 숫자만 올라갑니다. 연도(2026)는 10년 전부터 셉니다.
    const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
    const counters = [...document.querySelectorAll(".stat strong")].map((element) => {
        const match = element.textContent.trim().match(/^(\d+)(.*)$/);
        if (!match) return null;
        const target = Number(match[1]);
        const start = target >= 1000 ? target - 10 : 0;
        const suffix = match[2];
        element.textContent = `${start}${suffix}`;
        return { element, target, start, suffix };
    }).filter(Boolean);

    const runCounter = ({ element, target, start, suffix }) => {
        const duration = 1400;
        const begin = performance.now();
        const step = (now) => {
            // 첫 프레임의 시각이 begin보다 조금 이를 수 있어서 0~1 사이로 고정합니다(음수 방지).
            const progress = easeOutExpo(Math.min(Math.max((now - begin) / duration, 0), 1));
            element.textContent = `${Math.round(start + (target - start) * progress)}${suffix}`;
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            counterObserver.unobserve(entry.target);
            const counter = counters.find((item) => item.element === entry.target);
            // 히어로 숫자는 카드가 들어온 다음에 세기 시작합니다.
            const wait = entry.target.closest(".home-hero") ? 700 : 250;
            if (counter) window.setTimeout(() => runCounter(counter), wait);
        });
    }, { threshold: 0.6 });

    counters.forEach(({ element }) => counterObserver.observe(element));

    // ==============================
    // 3. 스크롤 연동
    // ==============================
    // 스크롤할 때마다 한 프레임에 한 번만 계산합니다(requestAnimationFrame).
    // transform 대신 translate·scale 속성을 써서 등장·hover 애니메이션과 겹치지 않게 합니다.
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const bigWord = document.querySelector(".hero-word, .page-word");
    const heroArch = document.querySelector(".hero-arch");
    const heroPhoto = document.querySelector(".hero-photo");
    const heroTags = [...document.querySelectorAll(".tag-float")];
    const stacksBand = document.querySelector(".stacks-band");
    const browserMocks = [...document.querySelectorAll(".project-card .browser-mock")];
    const journeyRails = [...document.querySelectorAll(".journey-step .journey-rail")];

    const updateScroll = () => {
        const y = window.scrollY;
        const vh = window.innerHeight;

        if (bigWord && y < vh * 1.5) {
            bigWord.style.translate = `0 ${y * 0.35}px`;
            bigWord.style.setProperty("--fade", clamp(1 - y / (vh * 0.8), 0, 1).toFixed(3));
        }

        if (y < vh * 1.5) {
            if (heroArch) heroArch.style.translate = `0 ${y * 0.12}px`;
            if (heroPhoto) heroPhoto.style.translate = `0 ${y * -0.05}px`;
            heroTags.forEach((tag, index) => {
                tag.style.translate = `0 ${y * -(0.18 + index * 0.08)}px`;
            });
        }

        // 스택 영역은 화면에 들어오면서 92% → 100% 크기로 펼쳐집니다.
        if (stacksBand) {
            const rect = stacksBand.getBoundingClientRect();
            const progress = clamp((vh - rect.top) / (vh * 0.6), 0, 1);
            stacksBand.style.scale = String(0.92 + progress * 0.08);
        }

        // 프로젝트 화면은 카드보다 조금 느리게 움직여 깊이감이 생깁니다.
        browserMocks.forEach((mock) => {
            const rect = mock.getBoundingClientRect();
            if (rect.bottom < -100 || rect.top > vh + 100) return;
            const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
            mock.style.translate = `0 ${offset * 36}px`;
        });

        // 타임라인 선은 화면 60% 지점을 지나간 만큼 파랗게 채워집니다.
        journeyRails.forEach((rail) => {
            const rect = rail.getBoundingClientRect();
            const fill = clamp((vh * 0.6 - rect.top) / Math.max(rect.height, 1), 0, 1);
            rail.style.setProperty("--fill", fill.toFixed(3));
        });
    };

    let ticking = false;
    const requestUpdate = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            ticking = false;
            updateScroll();
        });
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    updateScroll();

    // ==============================
    // 4. 마우스 반응 (마우스가 있는 기기에서만)
    // ==============================
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // 카드 위에서 커서를 따라오는 빛
    document.querySelectorAll(".activity-card, .project-card, .trio .card").forEach((card) => {
        card.classList.add("spotlight");
        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
            card.style.setProperty("--my", `${event.clientY - rect.top}px`);
        });
    });

    // 프로젝트 미리보기 화면이 커서 방향으로 살짝 기울어집니다.
    document.querySelectorAll(".project-card").forEach((card) => {
        const visual = card.querySelector(".project-visual");
        if (!visual) return;
        card.addEventListener("pointermove", (event) => {
            const rect = visual.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            visual.style.setProperty("--ry", `${clamp(x, -0.5, 0.5) * 10}deg`);
            visual.style.setProperty("--rx", `${clamp(-y, -0.5, 0.5) * 8}deg`);
        });
        card.addEventListener("pointerleave", () => {
            visual.style.setProperty("--ry", "0deg");
            visual.style.setProperty("--rx", "0deg");
        });
    });
})();
