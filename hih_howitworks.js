// hih-language.js의 t()는 선택된 언어의 문구를 반환합니다.
// 분류 ID와 파일 데이터 대신 화면에 보이는 문자열에만 사용합니다.
// 번역 파일이 누락되어도 기본 문구로 업로드와 필터 기능을 계속 실행합니다.
const t = (message, values = {}) => {
    if (window.HIHLanguage?.t) return window.HIHLanguage.t(message, values);
    return message.replace(/\{(\w+)\}/g, (match, key) =>
        Object.hasOwn(values, key) ? String(values[key]) : match);
};

// ==============================
// 1. 애니메이션
// ==============================
// 스크롤 등장, 숫자 카운트, 패럴랙스, 마우스 기울기는 모두 hih-motion.js에 있습니다.

// ==============================
// 2. 메뉴 버튼 / 상단 내비게이션
// ==============================
// 넓은 화면에서는 링크가 상단에 그대로 보이고,
// 좁은 화면(1080px 이하)에서는 메뉴 버튼으로 링크 패널을 열고 닫습니다.
const navLinks = document.querySelector(".nav-links");
const navActions = document.querySelector(".nav-actions");

if (navLinks && navActions) {
    const menuButton = document.createElement("button");
    const menuScrim = document.createElement("div");
    const compactNav = window.matchMedia("(max-width: 1080px)");

    menuButton.className = "menu-toggle";
    menuButton.type = "button";
    menuButton.setAttribute("aria-label", t("Open menu"));
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", navLinks.id);
    menuButton.innerHTML = `<span class="ms" aria-hidden="true" translate="no">menu</span>`;

    menuScrim.className = "menu-scrim";
    document.body.prepend(menuScrim);
    navActions.append(menuButton);

    // body에 nav-open 클래스를 붙이면 CSS에서 링크 패널이 보이게 됩니다.
    // 좁은 화면에서 닫혀 있을 때만 링크를 inert로 만들어 키보드 포커스를 막습니다.
    const setMenuOpen = (isOpen) => {
        const wasOpen = menuButton.getAttribute("aria-expanded") === "true";
        navLinks.inert = compactNav.matches && !isOpen;
        document.body.classList.toggle("nav-open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", t(isOpen ? "Close menu" : "Open menu"));
        if (isOpen) navLinks.querySelector("a")?.focus({ preventScroll: true });
        else if (wasOpen) menuButton.focus({ preventScroll: true });
    };

    setMenuOpen(false);
    compactNav.addEventListener("change", () => setMenuOpen(false));

    menuButton.addEventListener("click", () => {
        setMenuOpen(!document.body.classList.contains("nav-open"));
    });

    menuScrim.addEventListener("click", () => setMenuOpen(false));

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuOpen(false);
        }
    });
    document.addEventListener("hih:languagechange", () => {
        menuButton.setAttribute("aria-label", t(document.body.classList.contains("nav-open") ? "Close menu" : "Open menu"));
    });
}



// ==============================
// 4. 짧은 알림 Toast 기능
// ==============================
// showToast("메시지")처럼 호출하면 화면 아래에 잠깐 알림이 나타납니다.
const showToast = (message, values) => {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = t(message, values);
    toast.setAttribute("role", "status");
    document.body.append(toast);

    requestAnimationFrame(() => toast.classList.add("is-visible"));

    setTimeout(() => {
        toast.classList.remove("is-visible");
        setTimeout(() => toast.remove(), 250);
    }, 2400);
};

// ==============================
// 5. Career Archive 상태값
// ==============================
// localStorage key와 현재 선택된 카테고리/학기를 저장하는 변수입니다.
const worksheetStorageKey = "hihCareerWorksheets";
const worksheetFileDbName = "hihCareerFiles";
const worksheetFileStoreName = "files";
let currentCategory = "all";
let currentSemester = "2026 2학기";

const categoryLabels = {
    all: "All",
    "Career Exploration": "진로 탐색",
    "Academic Interests": "관심사와 특기",
    "Learning Archive": "진로 시간 학습지"
};

// 사용자가 입력한 문자를 HTML에 넣을 때 태그로 실행되지 않도록 안전하게 바꿉니다.
const escapeHTML = (value = "") => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

// 디자인의 Button 컴포넌트(알약 라벨 + 동그란 화살표)를 링크로 만듭니다.
// label은 이미 안전한 문자열(t()의 결과)이어야 합니다.
const buttonHTML = (label, attributes, variant = "") => {
        return `<a class="btn ${variant}" ${attributes}><span class="btn-label">${label}</span><span class="btn-arrow" aria-hidden="true"><span class="ms" translate="no">arrow_outward</span></span></a>`;
};

// ==============================
// 6. 공통 모달 기능
// ==============================
// openModal(() => ({ title, subtitle, body })) 형태로 호출하면 팝업이 열립니다.
// 함수를 전달하면 언어를 바꿀 때 내용만 다시 그릴 수 있습니다.
const openModal = (getContent, onClose) => {
    const opener = document.activeElement;
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    const render = () => {
        const { title, subtitle, body, actions = "" } = getContent();
        const safeTitle = escapeHTML(title);
        const hadFocus = overlay.contains(document.activeElement);
        overlay.innerHTML = `
        <section class="modal-card" role="dialog" aria-modal="true" aria-label="${safeTitle}">
            <button class="modal-close" type="button" aria-label="${t("Close")}"><span class="ms" aria-hidden="true" translate="no">close</span></button>
            <p class="eyebrow">${escapeHTML(subtitle)}</p>
            <h2>${safeTitle}</h2>
            <p>${escapeHTML(body)}</p>
            ${actions}
        </section>
    `;
        if (hadFocus) overlay.querySelector(".modal-close").focus();
    };
    render();
    document.addEventListener("hih:languagechange", render);

    document.body.append(overlay);
    requestAnimationFrame(() => overlay.classList.add("is-visible"));
    overlay.querySelector(".modal-close").focus({ preventScroll: true });

    const handleEscape = (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            closeModal();
        }
        if (event.key === "Tab") {
            const controls = [...overlay.querySelectorAll("button, a[href]")];
            const boundary = event.shiftKey ? controls.at(0) : controls.at(-1);
            if (document.activeElement === boundary || !overlay.contains(document.activeElement)) {
                event.preventDefault();
                (event.shiftKey ? controls.at(-1) : controls.at(0)).focus();
            }
        }
    };

    const closeModal = () => {
        document.removeEventListener("keydown", handleEscape);
        document.removeEventListener("hih:languagechange", render);
        overlay.remove();
        onClose?.();
        opener?.focus({ preventScroll: true });
    };

    overlay.addEventListener("click", (event) => {
        if (event.target === overlay || event.target.closest(".modal-close")) {
            closeModal();
        }
    });

    document.addEventListener("keydown", handleEscape);
};

// ==============================
// 7. Career Archive 데이터 저장 / 불러오기
// ==============================
// localStorage는 브라우저 안에 데이터를 저장합니다. 새로고침해도 남습니다.
const getStoredWorksheets = () => {
    try {
        const stored = JSON.parse(localStorage.getItem(worksheetStorageKey));
        return Array.isArray(stored) ? stored.filter((item) => item && typeof item === "object") : [];
    } catch {
        return [];
    }
};

const saveStoredWorksheets = (worksheets) => {
    localStorage.setItem(worksheetStorageKey, JSON.stringify(worksheets));
};

// localStorage에는 카드 정보, IndexedDB에는 실제 파일이 저장됩니다.
// 그래서 파일이 필요한 카드인데 IndexedDB 파일이 사라졌다면 카드 정보도 같이 정리합니다.
const getValidStoredWorksheets = async () => {
    const worksheets = getStoredWorksheets();

    if (!worksheets.some((worksheet) => worksheet.fileName)) {
        return worksheets;
    }

    const checkedWorksheets = await Promise.all(worksheets.map(async (worksheet) => {
        if (!worksheet.fileName || worksheet.fileData) {
            return worksheet;
        }

        try {
            const storedFile = await getWorksheetFile(worksheet.id);
            return storedFile ? worksheet : null;
        } catch {
            // A failed read is different from a successfully checked missing file.
            return worksheet;
        }
    }));

    const validWorksheets = checkedWorksheets.filter(Boolean);

    if (validWorksheets.length !== worksheets.length) {
        const missing = new Set(worksheets.filter((_, index) => !checkedWorksheets[index]).map((worksheet) => worksheet.id));
        try {
            saveStoredWorksheets(getStoredWorksheets().filter((worksheet) => !missing.has(worksheet.id)));
        } catch {
            return validWorksheets;
        }
        showToast("Missing file cards were removed");
    }

    return validWorksheets;
};

// 각 학습지를 구분하기 위한 고유 ID를 만듭니다.
const makeId = () => {
    if (crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return `worksheet-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
};

// IndexedDB는 PDF/이미지 같은 파일 Blob을 브라우저 안에 저장할 때 씁니다.
const openWorksheetFileDb = () => new Promise((resolve, reject) => {
    const request = indexedDB.open(worksheetFileDbName, 1);

    request.addEventListener("upgradeneeded", () => {
        request.result.createObjectStore(worksheetFileStoreName);
    });

    request.addEventListener("success", () => {
        const db = request.result;
        db.addEventListener("versionchange", () => db.close());
        resolve(db);
    });
    request.addEventListener("error", () => reject(request.error));
});

const storeWorksheetFile = async (id, file) => {
    const db = await openWorksheetFileDb();
    try {
        await new Promise((resolve, reject) => {
            const transaction = db.transaction(worksheetFileStoreName, "readwrite");
            transaction.objectStore(worksheetFileStoreName).put(file, id);
            transaction.addEventListener("complete", resolve);
            transaction.addEventListener("abort", () => reject(transaction.error));
        });
    } finally {
        db.close();
    }
};

const getWorksheetFile = async (id) => {
    const db = await openWorksheetFileDb();
    try {
        return await new Promise((resolve, reject) => {
            const request = db.transaction(worksheetFileStoreName).objectStore(worksheetFileStoreName).get(id);
            request.addEventListener("success", () => resolve(request.result));
            request.addEventListener("error", () => reject(request.error));
        });
    } finally {
        db.close();
    }
};

const worksheetGrid = document.querySelector(".worksheet-grid");
const archiveList = document.querySelector(".archive-list");
const archiveForm = document.querySelector(".archive-form");

// 현재 필터 결과가 비어 있으면 empty-state 문구를 보여줍니다.
const updateWorksheetEmptyState = () => {
    const emptyState = document.querySelector(".empty-state");
    const visibleCards = document.querySelectorAll(".paper-card:not([hidden])").length;

    if (emptyState) {
        emptyState.hidden = visibleCards > 0;
        const hasCards = Boolean(worksheetGrid?.querySelector(".paper-card"));
        emptyState.querySelector(".empty-title").textContent = t(hasCards ? "Nothing here yet." : "No worksheets yet.");
        emptyState.querySelector(".empty-text").textContent = !hasCards
            ? t("Add your class handouts or worksheets using the form on the left.")
            : t("No worksheets in {semester} / {category}.", {
                semester: t(currentSemester), category: t(categoryLabels[currentCategory] || currentCategory)
            });
    }
};

// 저장된 학습지 데이터 하나를 실제 HTML 카드 요소로 바꿉니다.
const buildPaperCard = (worksheet) => {
    const card = document.createElement("article");
    card.className = "paper-card is-added";
    card.dataset.id = worksheet.id;
    card.dataset.category = worksheet.category;
    card.dataset.semester = worksheet.semester;
    card.dataset.fileName = worksheet.fileName || "";
    card.dataset.fileType = worksheet.fileType || "";
    card.dataset.fileData = worksheet.fileData || "";

    card.innerHTML = `
        <div class="paper-visual" aria-hidden="true">
            <span class="paper-icon">${escapeHTML(worksheet.fileLabel || "DOC")}</span>
        </div>
        <div class="paper-copy">
            <h3>${escapeHTML(worksheet.title)}</h3>
            <p>${escapeHTML(worksheet.description)}</p>
        </div>
        <div class="paper-meta">
            <time>${escapeHTML(worksheet.date)}</time>
            <small>${escapeHTML(t(worksheet.semester))} · ${escapeHTML(t(categoryLabels[worksheet.category] || worksheet.category))}</small>
        </div>
        <span class="paper-cta">${t("Open Item")}</span>
    `;

    return card;
};

// 카드에 클릭/키보드 이벤트를 붙여서 모달 미리보기가 열리게 합니다.
const attachPaperCardBehavior = (card) => {
    if (card.dataset.bound === "true") return;
    card.dataset.bound = "true";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    const openPaper = async () => {
        const title = card.querySelector("h3")?.textContent.trim();
        const desc = card.querySelector("p")?.textContent.trim();
        const date = card.querySelector("time")?.textContent.trim();
        const id = card.dataset.id;
        const fileName = card.dataset.fileName;
        const fileData = card.dataset.fileData;
        let preview = "";
        let fileUrl = /^data:(?:application\/pdf|image\/(?:png|jpeg|gif|webp|bmp));base64,[a-z0-9+/=]+$/i.test(fileData) ? fileData : "";
        let resolvedFileType = card.dataset.fileType;

        if (!fileUrl && fileName && id) {
            try {
                const storedFile = await getWorksheetFile(id);

                if (storedFile) {
                    fileUrl = URL.createObjectURL(storedFile);
                    resolvedFileType = storedFile.type || resolvedFileType;
                }
            } catch {
                showToast("Could not open this file");
                return;
            }
        }

        if (fileUrl && resolvedFileType.startsWith("image/")) {
            preview = `<div class="modal-preview"><img src="${fileUrl}" alt="${escapeHTML(fileName)}"></div>`;
        } else if (fileUrl && resolvedFileType === "application/pdf") {
            preview = `<div class="modal-preview"><iframe src="${fileUrl}" title="${escapeHTML(fileName)}"></iframe></div>`;
        }

        const fileActions = () => fileUrl
            ? `
                <div class="modal-actions">
                    ${buttonHTML(t("Open File"), `href="${fileUrl}" target="_blank" rel="noopener"`, "btn--outline")}
                    ${buttonHTML(t("Download File"), `href="${fileUrl}" download="${escapeHTML(fileName)}"`, "btn--blue")}
                </div>
            `
            : fileName
                ? `<p class="file-missing">${t("The file name is saved, but the file data is missing. Please attach the same file again.")}</p>`
                : "";

        openModal(() => ({
            title: title || t("Career worksheet"),
            subtitle: t("Worksheet Preview"),
            body: `${desc || t("Career learning archive item")} · ${date || t("No date")}. ${fileName ? t("Attached file: {fileName}", { fileName }) : t("This worksheet is saved as a note without a file.")}`,
            actions: `${preview}${fileActions()}`
        }), () => {
            if (fileUrl.startsWith("blob:")) setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
        });
    };

    card.addEventListener("click", openPaper);
    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPaper();
        }
    });
};

// 왼쪽 학기 목록을 저장된 데이터 기준으로 다시 그립니다.
const renderArchiveLinks = (worksheets = getStoredWorksheets()) => {
    if (!archiveList) return;

    const options = archiveForm?.elements.worksheetSemester.options || [];
    const semesters = [...new Set([...Array.from(options, (option) => option.value), ...worksheets.map((worksheet) => worksheet.semester)])]
        .filter(Boolean);

    archiveList.innerHTML = "";

    semesters.forEach((semester) => {
        const link = document.createElement("a");
        link.href = "#";
        link.textContent = t(semester);
        link.classList.toggle("active", semester === currentSemester);
        if (semester === currentSemester) link.setAttribute("aria-current", "true");
        link.addEventListener("click", (event) => {
            event.preventDefault();
            currentSemester = semester;
            archiveList.querySelectorAll("a").forEach((item) => {
                item.classList.toggle("active", item === link);
                if (item === link) item.setAttribute("aria-current", "true");
                else item.removeAttribute("aria-current");
            });
            filterWorksheets();
            showToast("{semester} opened", { semester: t(semester) });
        });
        archiveList.append(link);
    });
};

// 현재 선택된 카테고리와 학기에 맞는 카드만 보여줍니다.
const filterWorksheets = () => {
    document.querySelectorAll(".paper-card").forEach((card) => {
        const matchesCategory = currentCategory === "all" || card.dataset.category === currentCategory;
        const matchesSemester = card.dataset.semester === currentSemester;
        card.hidden = !(matchesCategory && matchesSemester);
    });

    updateWorksheetEmptyState();
};

// localStorage에 저장된 학습지들을 화면에 다시 렌더링합니다.
let archiveRenderVersion = 0;
const renderStoredWorksheets = async () => {
    if (!worksheetGrid) return;
    const version = ++archiveRenderVersion;
    const worksheets = await getValidStoredWorksheets();
    if (version !== archiveRenderVersion) return;
    worksheetGrid.querySelectorAll(".paper-card").forEach((card) => card.remove());

    renderArchiveLinks(worksheets);

    worksheets.forEach((worksheet) => {
        const card = buildPaperCard(worksheet);
        worksheetGrid.append(card);
        attachPaperCardBehavior(card);
    });

    filterWorksheets();
};

// ==============================
// 8. Career Archive 카테고리 탭
// ==============================
// Career Exploration / Academic Interests / Learning Archive 버튼 필터 기능입니다.
const archiveCategoryButtons = document.querySelectorAll(".dashboard-tabs [data-category]");
const updateSelectedButtons = (buttons, isSelected) => {
    buttons.forEach((button) => {
        const selected = isSelected(button);
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
};
archiveCategoryButtons.forEach((tab) => {
    tab.addEventListener("click", () => {
        currentCategory = tab.dataset.category;
        updateSelectedButtons(archiveCategoryButtons, (button) => button === tab);
        if (currentCategory !== "all") archiveForm.elements.worksheetCategory.value = currentCategory;
        filterWorksheets();
    });
});

// 파일을 고르면 점선 박스 안에 파일 이름을 보여줍니다.
const fileDropText = document.querySelector(".file-drop-text");
const showChosenFile = () => {
    if (!fileDropText || !archiveForm) return;
    const file = archiveForm.elements.worksheetFile.files[0];
    fileDropText.textContent = file ? file.name : t("Drop a file or browse");
};
archiveForm?.elements.worksheetFile.addEventListener("change", showChosenFile);
document.addEventListener("hih:languagechange", showChosenFile);

// ==============================
// 8-1. 인쇄 / 자료실 내보내기 / 가져오기
// ==============================
document.querySelector('[data-action="print"]')?.addEventListener("click", () => window.print());

const blobToDataUrl = (blob) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(reader.error));
    reader.readAsDataURL(blob);
});

// 내보내기: 카드 정보와 IndexedDB에 있는 파일을 JSON 하나로 묶어 내려받습니다.
document.querySelector('[data-action="export-archive"]')?.addEventListener("click", async () => {
    const worksheets = await getValidStoredWorksheets();
    if (!worksheets.length) {
        showToast("There is nothing to export yet.");
        return;
    }
    const items = await Promise.all(worksheets.map(async (worksheet) => {
        if (!worksheet.fileName || worksheet.fileData) return worksheet;
        try {
            const file = await getWorksheetFile(worksheet.id);
            return file ? { ...worksheet, fileData: await blobToDataUrl(file) } : worksheet;
        } catch {
            return worksheet;
        }
    }));
    const blob = new Blob([JSON.stringify({ app: "HIH Career Archive", version: 1, items }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `hih-career-archive-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Archive exported");
});

// 가져오기: 내보낸 JSON을 읽어 같은 ID가 없는 카드만 추가합니다.
// 파일은 다시 IndexedDB에 넣고, localStorage에는 카드 정보만 저장합니다.
const archiveImportInput = document.getElementById("archive-import");
document.querySelector('[data-action="import-archive"]')?.addEventListener("click", () => archiveImportInput?.click());
archiveImportInput?.addEventListener("change", async () => {
    const file = archiveImportInput.files[0];
    archiveImportInput.value = "";
    if (!file) return;
    try {
        const parsed = JSON.parse(await file.text());
        const incoming = Array.isArray(parsed?.items) ? parsed.items : [];
        const existing = getStoredWorksheets();
        const knownIds = new Set(existing.map((worksheet) => worksheet.id));
        const added = [];
        for (const item of incoming) {
            if (!item || typeof item !== "object" || typeof item.title !== "string") continue;
            const worksheet = {
                id: knownIds.has(item.id) || typeof item.id !== "string" ? makeId() : item.id,
                title: item.title,
                description: String(item.description || ""),
                category: categoryLabels[item.category] && item.category !== "all" ? item.category : "Learning Archive",
                semester: String(item.semester || currentSemester),
                date: String(item.date || ""),
                fileName: String(item.fileName || ""),
                fileType: String(item.fileType || ""),
                fileData: "",
                fileLabel: ["PDF", "IMG", "DOC"].includes(item.fileLabel) ? item.fileLabel : "DOC"
            };
            if (worksheet.fileName && /^data:[^;]+;base64,/.test(item.fileData || "")) {
                const blob = await (await fetch(item.fileData)).blob();
                await storeWorksheetFile(worksheet.id, blob);
            } else {
                worksheet.fileName = "";
                worksheet.fileType = "";
                worksheet.fileLabel = "DOC";
            }
            knownIds.add(worksheet.id);
            added.push(worksheet);
        }
        saveStoredWorksheets([...existing, ...added]);
        await renderStoredWorksheets();
        showToast("{count} items imported", { count: added.length });
    } catch {
        showToast("Could not import this file");
    }
});

// ==============================
// 9. Skills & Activities 탭
// ==============================
const activityButtons = document.querySelectorAll(".activity-tabs button");
activityButtons.forEach((tab) => {
    tab.addEventListener("click", () => {
        updateSelectedButtons(activityButtons, (button) => {
            const selected = button === tab;
            document.getElementById(button.getAttribute("aria-controls")).hidden = !selected;
            return selected;
        });
    });
});

// "View certificates" 버튼은 Certificates 탭을 열고 위로 스크롤합니다.
document.querySelectorAll("[data-show-tab]").forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelector(`.activity-tabs [aria-controls="${link.dataset.showTab}"]`)?.click();
    });
});

// ==============================
// 10. 학습지 추가 폼
// ==============================
// 폼 입력값을 읽고, 파일이 있으면 읽은 뒤 localStorage에 저장합니다.
if (archiveForm && worksheetGrid) {
    archiveForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const data = new FormData(archiveForm);
        const file = data.get("worksheetFile");
        let fileName = "";
        let fileType = "";
        let fileLabel = "DOC";

        if (file && file.size > 0) {
            fileName = file.name;
            fileType = file.type || "application/octet-stream";
            fileLabel = fileType.startsWith("image/") ? "IMG" : "PDF";
        }

        const worksheet = {
            id: makeId(),
            title: data.get("worksheetTitle").trim(),
            description: data.get("worksheetDescription").trim(),
            category: data.get("worksheetCategory"),
            semester: data.get("worksheetSemester"),
            date: data.get("worksheetDate"),
            fileName,
            fileType,
            fileData: "",
            fileLabel
        };

        if (file && file.size > 0) {
            try {
                await storeWorksheetFile(worksheet.id, file);
            } catch {
                showToast("Could not save this file in the browser");
                return;
            }
        }

        try {
            const worksheets = getStoredWorksheets();
            worksheets.push(worksheet);
            saveStoredWorksheets(worksheets);
        } catch {
            showToast("Browser storage is full. Try a smaller file.");
            return;
        }

        currentCategory = worksheet.category;
        currentSemester = worksheet.semester;

        updateSelectedButtons(archiveCategoryButtons, (tab) => tab.dataset.category === currentCategory);

        await renderStoredWorksheets();
        archiveForm.reset();
        showChosenFile();
        archiveForm.elements.worksheetCategory.value = currentCategory;
        archiveForm.elements.worksheetSemester.value = currentSemester;
        showToast("Worksheet added to Career Archive");
    });
}

// Career Archive 페이지가 열릴 때 저장된 자료와 학기 목록을 먼저 그립니다.
renderStoredWorksheets();

// 개발자도구에서 IndexedDB를 지운 뒤 다시 탭으로 돌아오면 화면도 다시 검사합니다.
window.addEventListener("focus", () => {
    renderStoredWorksheets();
});

// ==============================
// 11. Projects 카드 모달
// ==============================
// 프로젝트 카드를 누르면 제목, 설명, 태그를 모아서 상세 모달로 보여줍니다.
const projectCards = document.querySelectorAll(".project-card");
const projectFilters = document.querySelectorAll("[data-project-filter]");
projectFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
        const category = filter.dataset.projectFilter;
        updateSelectedButtons(projectFilters, (button) => button === filter);
        projectCards.forEach((project) => {
            project.hidden = category !== "all" && project.dataset.projectCategory !== category;
        });
    });
});
projectCards.forEach((project) => {
    const openProject = () => {
        openModal(() => {
            const title = project.querySelector(".project-title")?.textContent.trim() || t("Project");
            const description = project.querySelector(".project-desc")?.textContent.trim() || t("Project detail");
            const tags = project.querySelector(".stack-pill")?.textContent.trim() || "";
            const image = project.querySelector(".browser-shot")?.getAttribute("src") || "";
            return {
                title,
                subtitle: t("Project Detail"),
                body: t("{description} Tags: {tags}.", { description, tags }),
                actions: `<img class="modal-project-image" src="${escapeHTML(image)}" alt="${escapeHTML(title)}">
                    <div class="modal-actions">${buttonHTML(t("View Growth"), `href="hih-growth%20jour.html?lang=${window.HIHLanguage?.language || "en"}"`)}</div>`
            };
        });
    };

    // GitHub 링크가 있는 카드는 새 탭에서 저장소를 열고, 없는 카드는 상세 모달을 엽니다.
    // 키보드는 카드 안의 버튼/링크로 엽니다.
    const repoURL = project.dataset.projectUrl;
    project.addEventListener("click", (event) => {
        if (!repoURL) {
            openProject();
            return;
        }
        if (event.target.closest("a")) return;
        window.open(repoURL, "_blank", "noopener");
    });
});

// ==============================
// 12. My Journey 데이터
// ==============================
// 타임라인 카드를 눌렀을 때 오른쪽 "Selected Moment" 카드에 들어갈 내용입니다.
// 문구는 hih-language.js 사전에서 한국어/영어로 바뀝니다.
const journeyDetails = {
    "2025.09": {
        title: "Back to programming",
        activity: "I came back to Python, which I had tried briefly in 5th grade, and from then on I started exploring many more kinds of programming.",
        lesson: "Coming back to something I had stopped showed me how much I actually enjoy building things."
    },
    "2026.02": {
        title: "Started learning web development",
        activity: "I started learning web development with HTML, CSS, and JavaScript. It sped up even more after I joined TAPIE.",
        lesson: "Design and coding work together to create one user experience."
    },
    "2026.03": {
        title: "Entered Sunrin Internet High School",
        activity: "I entered Sunrin Internet High School and began studying software in earnest.",
        lesson: "Being around friends who love building things pushed me to set bigger goals."
    },
    "2026.04": {
        title: "Joined TAPIE",
        activity: "I joined TAPIE, a club at my school, and my web development started moving much faster.",
        lesson: "Learning alongside teammates helps me grow much faster than studying alone."
    },
    "2026.05": {
        title: "Started learning React",
        activity: "I studied how to break interfaces into components and manage state.",
        lesson: "Breaking a large interface into smaller parts makes it easier to build."
    },
    "2026.06": {
        title: "First project experience",
        activity: "I explored UI structure and user flows while building the Seoul Donghaeng Plaza kiosk project.",
        lesson: "A project needs a structure that real people can use easily, as well as a good-looking interface."
    },
    "2026.07": {
        title: "First hackathon",
        activity: "I took part in the 2026 Chuncheon Data Hackathon and received the Encouragement Award.",
        lesson: "Working with real data under a time limit taught me to plan, split the work, and finish."
    },
    "2026.08": {
        title: "Started my first social web service",
        activity: "I started building the website for Rumaisa School, a Qur'an learning space for Indonesian Muslim children in Korea.",
        lesson: "Building for a real community means listening first to what the people using it actually need."
    },
    "2026.09": {
        title: "Building an AI agent",
        activity: "I designed and tested a small AI agent that can understand a goal, use tools, and continue a task. I also launched the Rumaisa School website and redesigned this portfolio, HIH.",
        lesson: "Building with AI requires more than prompts: the goal, context, and verification process all need to be designed."
    },
    "2026.10": {
        title: "Building for my community",
        activity: "I built Peta Kampung Al Falah, a 3D map of the neighborhood around Masjid Al-Falah Seoul, and CISS Our Mosque Prayer Time, a live prayer-time screen for the mosque.",
        lesson: "Building for people I know made me think about what they actually need every day."
    },
    "2026.11": {
        title: "AISW Encouragement Award",
        activity: "I received the Encouragement Award at the National High School Club AISW Competition and built Samkim Keepr, an app that checks voice changes during meals for people with swallowing difficulties.",
        lesson: "Technology feels most meaningful when it solves a real problem for someone."
    },
    "2026.12": {
        title: "Building HAI",
        activity: "I started HAI (Halim Autonomous Intelligence), a multi-agent AI where a core agent hands each request to research, school, developer, business, and personal agents.",
        lesson: "Splitting one big AI into specialized agents makes each part easier to design, test, and improve."
    }
};

// ==============================
// 13. My Journey 클릭 기능
// ==============================
// 왼쪽 월별 카드를 누르면 오른쪽 상세 내용이 해당 월의 내용으로 바뀝니다.
const journeySteps = document.querySelectorAll(".journey-step");
journeySteps.forEach((step) => {
    const card = step.querySelector(".journey-card");

    const updateJourney = (notify = true) => {
        const date = card.querySelector("time")?.textContent.trim();
        const detail = journeyDetails[date];
        const panel = document.querySelector(".journey-detail");

        if (!detail || !panel) return;

        journeySteps.forEach((entry) => {
            entry.classList.toggle("current", entry === step);
            entry.querySelector(".journey-card").setAttribute("aria-pressed", String(entry === step));
        });
        panel.querySelector(".journey-date").textContent = date;
        panel.querySelector(".journey-title").textContent = t(detail.title);
        panel.querySelector(".journey-activity").textContent = t(detail.activity);
        panel.querySelector(".journey-lesson").textContent = t(detail.lesson);
        if (notify) showToast("{date} journey selected", { date });
    };

    card.addEventListener("click", () => updateJourney());
    document.addEventListener("hih:languagechange", () => {
        if (step.classList.contains("current")) updateJourney(false);
    });
});

// 13-1. 언어만 바뀌면 카드의 표시 문구만 갱신합니다. 파일과 필터 값은 그대로입니다.
document.addEventListener("hih:languagechange", () => {
    if (!worksheetGrid) return;
    renderArchiveLinks();
    worksheetGrid.querySelectorAll(".paper-card").forEach((card) => {
        card.querySelector("small").textContent = `${t(card.dataset.semester)} · ${t(categoryLabels[card.dataset.category] || card.dataset.category)}`;
        card.querySelector(".paper-cta").textContent = t("Open Item");
    });
    updateWorksheetEmptyState();
});

// ==============================
// 14. Bio-site 요청 폼
// ==============================
// Bio-site 제작 요청 정보를 브라우저 localStorage에 저장합니다.
const bioForm = document.querySelector(".bio-form");

if (bioForm) {
    bioForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = new FormData(bioForm);
        const request = {
            name: data.get("name")?.trim(),
            title: data.get("title")?.trim(),
            layout: data.get("layout"),
            features: data.get("features")?.trim(),
            savedAt: new Date().toISOString()
        };

        if (!request.name || !request.title || !request.layout || !request.features) {
            showToast("Please fill in every field first");
            return;
        }

        try {
            localStorage.setItem("hihBioSiteRequest", JSON.stringify(request));
        } catch {
            showToast("Could not save the request in this browser.");
            return;
        }
        showToast("Bio-site request saved in this browser");
        bioForm.reset();
    });
}

// ==============================
// 헤더 스크롤 상태
// ==============================
// 조금이라도 스크롤하면 헤더에 is-scrolled를 붙여 반투명 배경을 보여줍니다.
const siteHeader = document.querySelector(".site-header");
if (siteHeader) {
    const updateHeader = () => siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}
