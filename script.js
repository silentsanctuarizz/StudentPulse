// =================================
// STUDENTPULSE - JAVASCRIPT (SUPABASE)
// =================================

const SUPABASE_URL = "https://llalnewfgdqggkwyfhii.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_0s886tCZ9gef7iJVY8AF7w_yYyYraPu";

const supabaseClient = (window.supabase && SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("YOUR_PROJECT_REF"))
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

const STORAGE_KEYS = {
    THEME: "studentpulse_theme_v1",
    SEEN_NOTIFICATIONS: "studentpulse_seen_notifications_v1",
    HEAD_SESSION: "studentpulse_head_session_v1"
};

const HEAD_ACCOUNT = {
    id: "00000000-0000-0000-0000-000000000001",
    email: "headaccount@cfsieducation.com",
    password: "headaccount123",
    role: "Head Account",
    teacherType: "School Head / Admin",
    fullName: "Head Administrator",
    studentName: "",
    grade: "",
    strand: "",
    section: ""
};

const REQUIRED_DOMAIN = "@cfsieducation.com";
const TEACHER_ACCESS_CODE = "CFSI-TEACHER-2026";
const PARENT_ACCESS_CODE = "CFSI-PARENT-2026";
const STUDENT_ACCESS_CODE = "CFSI-STUDENT-2026";

const SECTION_OPTIONS = {
    "11|ABM": ["Fabella", "Franklin"],
    "11|HUMSS": ["Lincoln", "Luther", "Sophocles", "Voltaire"],
    "11|ICT": ["Stallman", "Zuckerberg"],
    "12|ABM": ["Maslow", "Walton"],
    "12|HUMSS": ["Gandhi", "Macaulay", "Mandela"],
    "12|ICT": ["Gosling", "Musk"]
};

const DEFAULT_SECTIONS = ["Lincoln", "Mandela"];

// PAGES
const loginPage = document.getElementById("loginPage");
const signupPage = document.getElementById("signupPage");
const aboutPage = document.getElementById("aboutPage");
const dashboardPage = document.getElementById("dashboardPage");

// LOGIN & SIGN UP FORMS
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username") || document.getElementById("loginEmail");
const passwordInput = document.getElementById("password") || document.getElementById("loginPassword");

const signupForm = document.getElementById("signupForm");
const regRoleInput = document.getElementById("regRole") || document.getElementById("signupRole");
const parentFieldsEl = document.getElementById("parentFields");
const parentCodeFieldsEl = document.getElementById("parentCodeFields");
const regStudentNameInput = document.getElementById("regStudentName") || document.getElementById("signupStudentName");
const regParentCodeInput = document.getElementById("regParentCode");
const studentCodeFieldsEl = document.getElementById("studentCodeFields");
const regStudentCodeInput = document.getElementById("regStudentCode");
const teacherFieldsEl = document.getElementById("teacherFields");
const regTeacherCodeInput = document.getElementById("regTeacherCode");
const regTeacherTypeInput = document.getElementById("regTeacherType");
const sectionFieldsEl = document.getElementById("sectionFields");
const regGradeInput = document.getElementById("regGrade");
const regStrandInput = document.getElementById("regStrand");
const regSectionInput = document.getElementById("regSection") || document.getElementById("signupGradeSection");

const goToSignup = document.getElementById("showSignupLink") || document.getElementById("goToSignup");
const goToLogin = document.getElementById("showLoginLink") || document.getElementById("goToLogin");
const backToAboutFromLogin = document.getElementById("backToAboutFromLoginLink");
const backToAboutFromSignup = document.getElementById("backToAboutFromSignupLink");
const goToLoginBtn = document.getElementById("goToLoginBtn");
const goToSignupBtn = document.getElementById("goToSignupBtn");
const heroLoginBtn = document.getElementById("heroLoginBtn");
const aboutNavBtn = document.getElementById("aboutNavBtn");
const aboutDashboardBtn = document.getElementById("aboutDashboardBtn");

// HEADER, MOBILE DRAWER & SIDEBAR BUTTONS
const dashboardLayoutEl = document.querySelector(".dashboard-layout");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const aboutThemeToggleBtn = document.getElementById("aboutThemeToggleBtn");
const logoutBtn = document.getElementById("logoutBtn");
const teacherNameEl = document.getElementById("teacherName") || document.getElementById("currentUserLabel");
const dashboardBtn = document.getElementById("dashboardBtn");
const addRecordBtn = document.getElementById("addRecordBtn");
const recordsBtn = document.getElementById("recordsBtn");
const myRecordsBtn = document.getElementById("myRecordsBtn");
const quickAddBtn = document.getElementById("quickAddBtn");

// DASHBOARD STAT FILTER ELEMENTS
const statFilterBtns = document.querySelectorAll(".stat-filter-btn");
const recentRecordsHeadingEl = document.getElementById("recentRecordsHeading");
const clearDashboardFilterBtn = document.getElementById("clearDashboardFilterBtn");

// NOTIFICATIONS & MY RECORDS ELEMENTS
const notificationWrapperEl = document.getElementById("notificationWrapper");
const notificationBtnEl = document.getElementById("notificationBtn");
const notificationBadgeEl = document.getElementById("notificationBadge");
const notificationPanelEl = document.getElementById("notificationPanel");
const myRecordsContent = document.getElementById("myRecordsContent");
const myRecordsHeadingEl = document.getElementById("myRecordsHeading");
const myRecordsSubtitleEl = document.getElementById("myRecordsSubtitle");
const myRecordsSearchInput = document.getElementById("myRecordsSearchInput");
const myRecordsListEl = document.getElementById("myRecordsList");

// CONTENT SECTIONS
const dashboardContent = document.getElementById("dashboardContent") || document.getElementById("dashboardSection");
const addRecordContent = document.getElementById("addRecordContent") || document.getElementById("addRecordSection");
const recordsContent = document.getElementById("recordsContent") || document.getElementById("recordsSection");

// FORM, RECORD AREAS, STATS & SEARCH
const behaviorForm = document.getElementById("behaviorForm");
const recordGradeInput = document.getElementById("recordGrade");
const recordStrandInput = document.getElementById("recordStrand");
const recordSectionInput = document.getElementById("section");
const recentRecordsEl = document.getElementById("recentRecords") || document.getElementById("recentRecordsList");
const allRecordsEl = document.getElementById("allRecords") || document.getElementById("allRecordsList");
const totalRecordsEl = document.getElementById("totalRecords") || document.getElementById("totalRecordsCount");
const positiveRecordsEl = document.getElementById("positiveRecords") || document.getElementById("positiveCount");
const concernRecordsEl = document.getElementById("concernRecords") || document.getElementById("concernCount");
const searchInput = document.getElementById("searchInput");
const clearAllBtn = document.getElementById("clearAllBtn");

// TOAST & MODAL ELEMENTS
const toastContainer = document.getElementById("toastContainer");
const confirmModal = document.getElementById("confirmModal");
const confirmTitleEl = document.getElementById("confirmTitle");
const confirmMessageEl = document.getElementById("confirmMessage");
const confirmCancelBtn = document.getElementById("confirmCancelBtn");
const confirmOkBtn = document.getElementById("confirmOkBtn");

// HEAD ACCOUNT UI ELEMENTS (AUTO-CREATED)
let manageAccountsBtn = null;
let manageAccountsContent = null;
let accountsSearchInput = null;
let accountsRoleFilter = null;
let accountsListEl = null;

let currentUser = null;
let cachedRecords = [];
let cachedProfiles = [];
let activeDashboardFilter = "all";
let selectedRecordId = null;
let isConfirmOpen = false;
let realtimeChannel = null;
let lastAnnouncedIds = new Set();

function ensureSupabaseReady() {
    if (!supabaseClient) {
        showToast("Supabase Not Configured", "Add your Supabase URL and publishable key in script.js.", "error");
        return false;
    }
    return true;
}

// =================================
// HEAD ACCOUNT HELPER & ADMIN PANEL
// =================================

function isHeadUser(user = currentUser) {
    if (!user) return false;
    return normalizeEmail(user.email) === HEAD_ACCOUNT.email || String(user.role || "").toLowerCase() === "head account";
}

function setHeadSessionActive(active) {
    try {
        if (active) {
            localStorage.setItem(STORAGE_KEYS.HEAD_SESSION, "true");
        } else {
            localStorage.removeItem(STORAGE_KEYS.HEAD_SESSION);
        }
    } catch {
        // Ignore storage errors
    }
}

function hasStoredHeadSession() {
    try {
        return localStorage.getItem(STORAGE_KEYS.HEAD_SESSION) === "true";
    } catch {
        return false;
    }
}

function ensureHeadAdminUI() {
    const sidebarEl = document.querySelector(".sidebar");
    const mainContentEl = document.querySelector(".main-content");
    if (!sidebarEl || !mainContentEl) return;

    if (!manageAccountsBtn) {
        manageAccountsBtn = document.getElementById("manageAccountsBtn");
        if (!manageAccountsBtn) {
            manageAccountsBtn = document.createElement("button");
            manageAccountsBtn.type = "button";
            manageAccountsBtn.id = "manageAccountsBtn";
            manageAccountsBtn.className = "nav-btn";
            manageAccountsBtn.textContent = "Manage Accounts";
            manageAccountsBtn.style.display = "none";
            sidebarEl.appendChild(manageAccountsBtn);
        }

        manageAccountsBtn.addEventListener("click", async () => {
            if (!isHeadUser()) return;
            switchTab("manageAccounts");
            cachedProfiles = await fetchAllProfiles();
            renderManageAccounts();
        });
    }

    if (!manageAccountsContent) {
        manageAccountsContent = document.getElementById("manageAccountsContent");
        if (!manageAccountsContent) {
            manageAccountsContent = document.createElement("section");
            manageAccountsContent.id = "manageAccountsContent";
            manageAccountsContent.className = "content-section";
            manageAccountsContent.setAttribute("data-page-title", "Manage Accounts | StudentPulse");
            manageAccountsContent.innerHTML = `
                <div class="page-title">
                    <h1>All Registered Accounts</h1>
                    <p>View teacher, parent, and student credentials or remove accounts.</p>
                </div>
                <div class="records-container">
                    <div class="search-area" style="flex-wrap: wrap;">
                        <input type="text" id="accountsSearchInput" placeholder="Search by name, email, role, section, or student...">
                        <select id="accountsRoleFilter" style="min-width: 170px; padding: 11px 14px; border: 1.5px solid var(--border-color); border-radius: var(--radius-sm); background: var(--bg-subtle); color: var(--text-primary); font-size: 14px;">
                            <option value="all">All Roles</option>
                            <option value="Teacher">Teachers Only</option>
                            <option value="Parent">Parents Only</option>
                            <option value="Student">Students Only</option>
                        </select>
                    </div>
                    <div id="accountsList"></div>
                </div>
            `;
            mainContentEl.appendChild(manageAccountsContent);
        }

        accountsSearchInput = document.getElementById("accountsSearchInput");
        accountsRoleFilter = document.getElementById("accountsRoleFilter");
        accountsListEl = document.getElementById("accountsList");

        if (accountsSearchInput) {
            accountsSearchInput.addEventListener("input", () => renderManageAccounts());
        }
        if (accountsRoleFilter) {
            accountsRoleFilter.addEventListener("change", () => renderManageAccounts());
        }
        if (accountsListEl) {
            accountsListEl.addEventListener("click", async (e) => {
                const delBtn = e.target.closest(".delete-account-btn");
                if (!delBtn || !isHeadUser() || !ensureSupabaseReady()) return;

                const targetId = delBtn.getAttribute("data-user-id");
                const targetName = delBtn.getAttribute("data-user-name") || "this user";
                const targetRole = delBtn.getAttribute("data-user-role") || "Account";

                if (targetId === HEAD_ACCOUNT.id) {
                    showToast("Protected Account", "The Head Account cannot be deleted.", "error");
                    return;
                }

                const confirmed = await showConfirm(
                    `Delete ${targetRole} Account?`,
                    `Permanently delete ${targetName}'s account? This cannot be undone.`,
                    "Delete Account"
                );
                if (!confirmed) return;

                await deleteAccountById(targetId, targetName);
            });
        }
    }
}

async function fetchAllProfiles() {
    if (!supabaseClient) return [];
    const { data, error } = await supabaseClient
        .from("profiles")
        .select("*")
        .order("full_name", { ascending: true });

    if (error) {
        console.error("Error loading profiles:", error);
        showToast("Load Error", "Could not fetch accounts from Supabase.", "error");
        return [];
    }

    return (data || []).map(mapProfileRow);
}

async function deleteAccountById(userId, userName = "Account") {
    if (!supabaseClient || !userId) return;

    // Try SECURITY DEFINER RPC first (removes from both profiles and auth.users)
    const { error: rpcError } = await supabaseClient.rpc("head_delete_user", {
        target_user_id: userId
    });

    if (rpcError) {
        // Fallback to deleting directly from profiles table
        const { error: tableError } = await supabaseClient
            .from("profiles")
            .delete()
            .eq("id", userId);

        if (tableError) {
            console.error("Error deleting account:", tableError);
            showToast("Delete Failed", tableError.message, "error");
            return;
        }
    }

    cachedProfiles = await fetchAllProfiles();
    renderManageAccounts();
    showToast("Account Deleted", `${userName} has been removed.`, "info");
}

function renderManageAccounts() {
    if (!isHeadUser() || !accountsListEl) return;

    const query = (accountsSearchInput ? accountsSearchInput.value : "").trim().toLowerCase();
    const roleFilter = accountsRoleFilter ? accountsRoleFilter.value : "all";

    const filtered = cachedProfiles.filter((acc) => {
        if (normalizeEmail(acc.email) === HEAD_ACCOUNT.email) return false;
        if (roleFilter !== "all" && String(acc.role || "") !== roleFilter) return false;
        if (!query) return true;
        return (
            String(acc.fullName || "").toLowerCase().includes(query) ||
            String(acc.email || "").toLowerCase().includes(query) ||
            String(acc.role || "").toLowerCase().includes(query) ||
            String(acc.teacherType || "").toLowerCase().includes(query) ||
            String(acc.studentName || "").toLowerCase().includes(query) ||
            String(acc.grade || "").toLowerCase().includes(query) ||
            String(acc.strand || "").toLowerCase().includes(query) ||
            String(acc.section || "").toLowerCase().includes(query)
        );
    });

    if (filtered.length === 0) {
        accountsListEl.innerHTML = `<div class="empty-message">No matching accounts found.</div>`;
        return;
    }

    accountsListEl.innerHTML = filtered.map((acc) => {
        const roleLower = String(acc.role || "").toLowerCase();
        const badgeClass = roleLower === "teacher"
            ? "positive"
            : roleLower === "parent"
                ? "concern"
                : "";

        const classInfo = [
            acc.grade ? `Grade ${normalizeGradeValue(acc.grade)}` : "",
            acc.strand || "",
            acc.section || ""
        ].filter(Boolean).join(" • ");

        const roleDetail = acc.role === "Teacher" && acc.teacherType
            ? `${acc.role} (${acc.teacherType})`
            : acc.role;

        const linkedStudentLine = acc.role === "Parent" && acc.studentName
            ? `<p><strong>Linked Student:</strong> ${escapeHTML(acc.studentName)}</p>`
            : "";

        const classLine = classInfo
            ? `<p><strong>Class:</strong> ${escapeHTML(classInfo)}</p>`
            : "";

        const passwordDisplay = acc.accountPassword
            ? `<code>${escapeHTML(acc.accountPassword)}</code>`
            : `<span style="color: var(--text-muted); font-style: italic;">Registered before password logging (manage in Supabase Auth)</span>`;

        return `
            <div class="record-card ${badgeClass}" style="cursor: default;">
                <h3>${escapeHTML(acc.fullName || acc.email)} — ${escapeHTML(roleDetail)}</h3>
                <p><strong>Email / User:</strong> <code>${escapeHTML(acc.email)}</code></p>
                <p><strong>Password:</strong> ${passwordDisplay}</p>
                ${linkedStudentLine}
                ${classLine}
                <button
                    type="button"
                    class="delete-btn delete-account-btn"
                    data-user-id="${escapeHTML(acc.id)}"
                    data-user-name="${escapeHTML(acc.fullName || acc.email)}"
                    data-user-role="${escapeHTML(acc.role || "User")}"
                >Delete ${escapeHTML(acc.role || "User")} Account</button>
            </div>
        `;
    }).join("");
}

// =================================
// RECORD CARD CLICK & TOP LINE COLOR
// =================================

function ensureRecordSelectionStyle() {
    if (document.getElementById("studentpulse-record-select-style")) return;
    const style = document.createElement("style");
    style.id = "studentpulse-record-select-style";
    style.textContent = `
        .record-card {
            cursor: pointer;
            position: relative;
            border-top: 3px solid transparent;
            transition: transform 0.16s ease, box-shadow 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;
        }
        .record-card.selected {
            border-top-width: 3px;
            border-top-style: solid;
            border-top-color: var(--primary);
            box-shadow: var(--shadow-md);
            background: var(--bg-surface);
        }
        .record-card.positive.selected {
            border-top-color: var(--success, #16a34a);
        }
        .record-card.concern.selected {
            border-top-color: var(--warning, #d97706);
        }
        .record-card.offense.selected {
            border-top-color: var(--danger, #dc2626);
        }
    `;
    document.head.appendChild(style);
}

ensureRecordSelectionStyle();

function syncSelectedRecordCards() {
    document.querySelectorAll(".record-card[data-record-id]").forEach((card) => {
        const isSelected = Boolean(selectedRecordId) && card.getAttribute("data-record-id") === String(selectedRecordId);
        card.classList.toggle("selected", isSelected);
        card.setAttribute("aria-selected", isSelected ? "true" : "false");
    });
}

function toggleSelectRecordCard(recordId) {
    if (!recordId) return;
    selectedRecordId = selectedRecordId === String(recordId) ? null : String(recordId);
    syncSelectedRecordCards();
}

function attachRecordCardClickHandlers(containerEl) {
    if (!containerEl) return;
    containerEl.addEventListener("click", (e) => {
        if (e.target.closest("button, input, select, textarea, a, form, .parent-feedback-form")) {
            return;
        }
        const card = e.target.closest(".record-card[data-record-id]");
        if (!card || !containerEl.contains(card)) return;
        const recordId = card.getAttribute("data-record-id");
        toggleSelectRecordCard(recordId);
    });
}

// =================================
// DASHBOARD STAT CARD FILTERING
// =================================

function setDashboardFilter(filterKey) {
    const valid = ["all", "positive", "concern"].includes(filterKey) ? filterKey : "all";
    activeDashboardFilter = valid;

    statFilterBtns.forEach((btn) => {
        const isSelected = btn.getAttribute("data-filter") === valid;
        btn.classList.toggle("active-filter", isSelected);
        btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    if (recentRecordsHeadingEl) {
        if (valid === "positive") {
            recentRecordsHeadingEl.textContent = "Positive Behavior Records";
        } else if (valid === "concern") {
            recentRecordsHeadingEl.textContent = "Concerns / Offenses Records";
        } else {
            recentRecordsHeadingEl.textContent = "Recent Behavioral Records";
        }
    }

    if (clearDashboardFilterBtn) {
        clearDashboardFilterBtn.style.display = valid === "all" ? "none" : "";
    }

    renderRecentDashboardRecords();
}

statFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const clickedFilter = btn.getAttribute("data-filter") || "all";
        if (clickedFilter !== "all" && activeDashboardFilter === clickedFilter) {
            setDashboardFilter("all");
        } else {
            setDashboardFilter(clickedFilter);
        }
    });
});

if (clearDashboardFilterBtn) {
    clearDashboardFilterBtn.addEventListener("click", () => {
        setDashboardFilter("all");
    });
}

function renderRecentDashboardRecords() {
    if (!currentUser || !recentRecordsEl) return;

    const records = getVisibleRecordsForUser(currentUser);
    let filtered = records;

    if (activeDashboardFilter === "positive") {
        filtered = records.filter((r) => String(r.recordType || "").toLowerCase() === "positive");
    } else if (activeDashboardFilter === "concern") {
        filtered = records.filter((r) => {
            const type = String(r.recordType || "").toLowerCase();
            return type === "concern" || type === "offense";
        });
    }

    const displayList = filtered.slice(0, 5);

    if (displayList.length === 0) {
        const emptyText = activeDashboardFilter === "positive"
            ? "No positive behavior records yet."
            : activeDashboardFilter === "concern"
                ? "No concern or offense records yet."
                : "No behavior records yet.";
        recentRecordsEl.innerHTML = `<div class="empty-message">${escapeHTML(emptyText)}</div>`;
        return;
    }

    recentRecordsEl.innerHTML = displayList.map((rec) => createRecordMarkup(rec, false)).join("");
    syncSelectedRecordCards();
}

// =================================
// PAGE TITLE HELPER
// =================================

function syncDocumentTitle(pageName, activeSectionEl = null) {
    if (pageName === "dashboard" && activeSectionEl) {
        const sectionTitle = activeSectionEl.getAttribute("data-page-title");
        if (sectionTitle) {
            document.title = sectionTitle;
            return;
        }
    }

    const pageElMap = {
        login: loginPage,
        signup: signupPage,
        about: aboutPage,
        dashboard: dashboardPage
    };
    const targetPage = pageElMap[pageName];
    const pageTitle = targetPage ? targetPage.getAttribute("data-page-title") : "";
    if (pageTitle) {
        document.title = pageTitle;
    }
}

// =================================
// PASSWORD EYE VIEWER TOGGLE
// =================================

function resetPasswordVisibility() {
    document.querySelectorAll(".toggle-password-btn").forEach((btn) => {
        const targetId = btn.getAttribute("data-target");
        const inputEl = targetId ? document.getElementById(targetId) : null;
        const eyeOpen = btn.querySelector(".eye-open");
        const eyeClosed = btn.querySelector(".eye-closed");

        if (inputEl) inputEl.type = "password";
        if (eyeOpen) eyeOpen.style.display = "";
        if (eyeClosed) eyeClosed.style.display = "none";
        btn.setAttribute("aria-label", "Show password");
    });
}

document.querySelectorAll(".toggle-password-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        const inputEl = targetId ? document.getElementById(targetId) : null;
        if (!inputEl) return;

        const isHidden = inputEl.type === "password";
        inputEl.type = isHidden ? "text" : "password";

        const eyeOpen = btn.querySelector(".eye-open");
        const eyeClosed = btn.querySelector(".eye-closed");
        if (eyeOpen) eyeOpen.style.display = isHidden ? "none" : "";
        if (eyeClosed) eyeClosed.style.display = isHidden ? "" : "none";
        btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
});

// =================================
// MOBILE SIDEBAR DRAWER
// =================================

function setSidebarOpen(open) {
    if (!dashboardLayoutEl) return;
    dashboardLayoutEl.classList.toggle("sidebar-open", Boolean(open));
    if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
        const isOpen = dashboardLayoutEl ? dashboardLayoutEl.classList.contains("sidebar-open") : false;
        setSidebarOpen(!isOpen);
    });
}

if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", () => setSidebarOpen(false));
}

// =================================
// LIGHT / DARK THEME
// =================================

function getSavedTheme() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.THEME);
        return saved === "dark" || saved === "light" ? saved : "light";
    } catch {
        return "light";
    }
}

function applyTheme(theme) {
    const cleanTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", cleanTheme);
    try {
        localStorage.setItem(STORAGE_KEYS.THEME, cleanTheme);
    } catch {
        // Ignore storage errors
    }
    if (themeToggleBtn) {
        themeToggleBtn.textContent = cleanTheme === "dark" ? "Light Mode" : "Dark Mode";
    }
    if (aboutThemeToggleBtn) {
        aboutThemeToggleBtn.textContent = cleanTheme === "dark" ? "Light Mode" : "Dark Mode";
    }
}

function handleThemeToggleClick() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", handleThemeToggleClick);
}

if (aboutThemeToggleBtn) {
    aboutThemeToggleBtn.addEventListener("click", handleThemeToggleClick);
}

// =================================
// ROLE & TEACHER ASSIGNMENT HELPERS
// =================================

function isTeacherUser(user = currentUser) {
    return String(user?.role || "").toLowerCase() === "teacher" || isHeadUser(user);
}

function isParentUser(user = currentUser) {
    return String(user?.role || "").toLowerCase() === "parent";
}

function isStudentUser(user = currentUser) {
    return String(user?.role || "").toLowerCase() === "student";
}

function getTeacherAssignment(user = currentUser) {
    if (!isTeacherUser(user)) return "";
    return String(user?.teacherType || "Class Adviser").trim();
}

function isNonAdviserTeacher() {
    const role = regRoleInput ? regRoleInput.value.trim() : "";
    if (role !== "Teacher") return false;
    const teacherType = regTeacherTypeInput ? regTeacherTypeInput.value.trim() : "";
    return teacherType === "Guidance" || teacherType === "Substitute Teacher";
}

function requiresSpecificSectionForSignup() {
    return !isNonAdviserTeacher();
}

function applyRolePermissions(user = currentUser) {
    ensureHeadAdminUI();
    const canManageRecords = isTeacherUser(user);
    const headMode = isHeadUser(user);

    if (addRecordBtn) {
        addRecordBtn.style.display = canManageRecords ? "" : "none";
    }
    if (quickAddBtn) {
        quickAddBtn.style.display = canManageRecords ? "" : "none";
    }
    if (clearAllBtn) {
        clearAllBtn.style.display = canManageRecords ? "" : "none";
    }
    if (manageAccountsBtn) {
        manageAccountsBtn.style.display = headMode ? "" : "none";
    }
    if (addRecordContent && !canManageRecords) {
        addRecordContent.classList.remove("active-content");
    }
    if (manageAccountsContent && !headMode) {
        manageAccountsContent.classList.remove("active-content");
    }
}

// =================================
// ACCOUNT NOTIFICATIONS SYSTEM
// =================================

function getSeenNotificationIds(userId) {
    if (!userId) return [];
    try {
        const raw = localStorage.getItem(`${STORAGE_KEYS.SEEN_NOTIFICATIONS}_${userId}`);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
        return [];
    }
}

function saveSeenNotificationIds(userId, ids) {
    if (!userId) return;
    try {
        localStorage.setItem(`${STORAGE_KEYS.SEEN_NOTIFICATIONS}_${userId}`, JSON.stringify(Array.from(new Set(ids.map(String)))));
    } catch {
        // Ignore storage errors
    }
}

function getPersonalRecordsForUser(user = currentUser) {
    if (!user) return [];

    if (isHeadUser(user)) {
        return cachedRecords;
    }

    if (isStudentUser(user)) {
        const targetName = String(user.fullName || "").trim().toLowerCase();
        if (!targetName) return [];
        return cachedRecords.filter((rec) =>
            String(rec.studentName || "").trim().toLowerCase() === targetName
        );
    }

    if (isParentUser(user)) {
        const childName = String(user.studentName || "").trim().toLowerCase();
        if (!childName) return [];
        return cachedRecords.filter((rec) =>
            String(rec.studentName || "").trim().toLowerCase() === childName
        );
    }

    if (isTeacherUser(user)) {
        const teacherName = String(user.fullName || "").trim().toLowerCase();
        if (!teacherName) return [];
        return cachedRecords.filter((rec) =>
            String(rec.teacherName || "").trim().toLowerCase() === teacherName
        );
    }

    return [];
}

function getAccountNotifications(user = currentUser) {
    if (!user || isTeacherUser(user)) return [];
    return getPersonalRecordsForUser(user);
}

function setNotificationPanelOpen(open) {
    if (!notificationPanelEl || !notificationBtnEl) return;
    const isOpen = Boolean(open);
    notificationPanelEl.classList.toggle("open", isOpen);
    notificationBtnEl.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (isOpen) {
        renderNotifications(false);
    }
}

if (notificationBtnEl) {
    notificationBtnEl.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = notificationPanelEl ? notificationPanelEl.classList.contains("open") : false;
        setNotificationPanelOpen(!isOpen);
    });
}

document.addEventListener("click", (e) => {
    if (notificationWrapperEl && !notificationWrapperEl.contains(e.target)) {
        setNotificationPanelOpen(false);
    }
});

function markAllNotificationsRead() {
    if (!currentUser) return;
    const notifications = getAccountNotifications(currentUser);
    const seen = getSeenNotificationIds(currentUser.id);
    notifications.forEach((rec) => seen.push(String(rec.id)));
    saveSeenNotificationIds(currentUser.id, seen);
    renderNotifications(false);
}

function renderNotifications(announceNew = false) {
    if (!notificationWrapperEl || !notificationBtnEl || !notificationPanelEl) return;

    if (!currentUser || isTeacherUser(currentUser)) {
        notificationWrapperEl.style.display = "none";
        setNotificationPanelOpen(false);
        return;
    }

    notificationWrapperEl.style.display = "inline-flex";

    const notifications = getAccountNotifications(currentUser);
    const seenIds = new Set(getSeenNotificationIds(currentUser.id));
    const unreadNotifications = notifications.filter((rec) => !seenIds.has(String(rec.id)));

    notificationBtnEl.classList.toggle("has-unread", unreadNotifications.length > 0);
    if (notificationBadgeEl) {
        notificationBadgeEl.textContent = String(unreadNotifications.length);
        notificationBadgeEl.style.display = unreadNotifications.length > 0 ? "inline-flex" : "none";
    }

    if (announceNew && unreadNotifications.length > 0) {
        const freshUnannounced = unreadNotifications.filter((rec) => !lastAnnouncedIds.has(String(rec.id)));
        if (freshUnannounced.length > 0) {
            freshUnannounced.forEach((rec) => lastAnnouncedIds.add(String(rec.id)));
            const latest = freshUnannounced[0];
            const subjectLabel = isParentUser(currentUser)
                ? `${latest.studentName} was added to a ${latest.recordType} record`
                : `You were added to a ${latest.recordType} record (${latest.behaviorCategory})`;
            showToast("New Record Notification", subjectLabel, latest.recordType === "Positive" ? "success" : "info");
        }
    }

    const headerHtml = `
        <div class="notification-panel-header">
            <span>Account Notifications</span>
            ${unreadNotifications.length > 0
                ? `<button type="button" id="markNotificationsReadBtn" class="notification-mark-btn">Mark all read</button>`
                : `<span class="notification-status-text">All caught up</span>`
            }
        </div>
    `;

    const listHtml = notifications.length === 0
        ? `<div class="notification-empty">No notifications for your account yet.</div>`
        : notifications.map((rec) => {
            const isUnread = !seenIds.has(String(rec.id));
            const titleText = isParentUser(currentUser)
                ? `${escapeHTML(rec.studentName)} received a ${escapeHTML(rec.recordType)} record`
                : `You were added to a ${escapeHTML(rec.recordType)} record`;
            return `
                <div class="notif-item ${isUnread ? "unread" : ""}" data-record-id="${escapeHTML(rec.id)}">
                    <div class="notif-item-top">
                        <span class="notif-item-title">${titleText}</span>
                        ${isUnread ? `<span class="notif-new-pill">NEW</span>` : ""}
                    </div>
                    <div class="notif-item-meta">${escapeHTML(rec.behaviorCategory)} • ${escapeHTML(rec.rating)}</div>
                    <div class="notif-item-comment">${escapeHTML(rec.comment)}</div>
                    <div class="notif-item-time">By ${escapeHTML(rec.teacherName || "Teacher")} • ${escapeHTML(rec.createdAt)}</div>
                </div>
            `;
        }).join("");

    notificationPanelEl.innerHTML = headerHtml + listHtml;

    const markReadBtn = document.getElementById("markNotificationsReadBtn");
    if (markReadBtn) {
        markReadBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            markAllNotificationsRead();
        });
    }

    notificationPanelEl.querySelectorAll(".notif-item").forEach((item) => {
        item.addEventListener("click", () => {
            const recId = item.getAttribute("data-record-id");
            if (recId && currentUser) {
                const updatedSeen = getSeenNotificationIds(currentUser.id);
                updatedSeen.push(String(recId));
                saveSeenNotificationIds(currentUser.id, updatedSeen);
                selectedRecordId = String(recId);
            }
            setNotificationPanelOpen(false);
            switchTab("myRecords");
            renderMyRecords();
        });
    });
}

function setupRealtimeNotifications() {
    if (!supabaseClient) return;

    if (realtimeChannel) {
        supabaseClient.removeChannel(realtimeChannel);
        realtimeChannel = null;
    }

    realtimeChannel = supabaseClient
        .channel("studentpulse-records-notifications")
        .on(
            "postgres_changes",
            { event: "*", schema: "public", table: "behavior_records" },
            async () => {
                if (!currentUser) return;
                cachedRecords = await fetchSharedRecords();
                renderAll();
                renderNotifications(true);
            }
        )
        .subscribe();
}

// =================================
// MY RECORDS TAB SECTION
// =================================

function renderMyRecords() {
    if (!currentUser || !myRecordsListEl) return;

    if (myRecordsHeadingEl) {
        if (isHeadUser(currentUser)) {
            myRecordsHeadingEl.textContent = "All System Behavioral Records";
        } else if (isParentUser(currentUser) && currentUser.studentName) {
            myRecordsHeadingEl.textContent = `My Records (${currentUser.studentName})`;
        } else if (isTeacherUser(currentUser)) {
            myRecordsHeadingEl.textContent = "My Recorded Entries";
        } else {
            myRecordsHeadingEl.textContent = "My Records";
        }
    }

    if (myRecordsSubtitleEl) {
        if (isHeadUser(currentUser)) {
            myRecordsSubtitleEl.textContent = "Complete overview of all behavior records logged across the school.";
        } else if (isParentUser(currentUser)) {
            myRecordsSubtitleEl.textContent = "Behavioral records logged for your student.";
        } else if (isTeacherUser(currentUser)) {
            myRecordsSubtitleEl.textContent = "Behavioral records you have logged.";
        } else {
            myRecordsSubtitleEl.textContent = "Behavioral records logged under your name.";
        }
    }

    const query = (myRecordsSearchInput ? myRecordsSearchInput.value : "").trim().toLowerCase();
    const personal = getPersonalRecordsForUser(currentUser);
    const filtered = query
        ? personal.filter((rec) =>
            String(rec.studentName || "").toLowerCase().includes(query) ||
            String(rec.grade || "").toLowerCase().includes(query) ||
            String(rec.strand || "").toLowerCase().includes(query) ||
            String(rec.section || "").toLowerCase().includes(query) ||
            String(rec.behaviorCategory || "").toLowerCase().includes(query) ||
            String(rec.rating || "").toLowerCase().includes(query) ||
            String(rec.recordType || "").toLowerCase().includes(query) ||
            String(rec.teacherType || "").toLowerCase().includes(query) ||
            String(rec.comment || "").toLowerCase().includes(query)
        )
        : personal;

    const emptyMsg = isParentUser(currentUser) && !currentUser.studentName
        ? "No linked student name on this parent account."
        : isTeacherUser(currentUser)
            ? "You haven't logged any behavior records yet."
            : "No records found under your account name yet.";

    myRecordsListEl.innerHTML = filtered.length === 0
        ? `<div class="empty-message">${escapeHTML(emptyMsg)}</div>`
        : filtered.map((rec) => createRecordMarkup(rec, true)).join("");
    syncSelectedRecordCards();
}

if (myRecordsSearchInput) {
    myRecordsSearchInput.addEventListener("input", () => {
        renderMyRecords();
    });
}

if (myRecordsListEl) {
    attachRecordCardClickHandlers(myRecordsListEl);
    myRecordsListEl.addEventListener("submit", handleParentFeedbackSubmit);
    myRecordsListEl.addEventListener("click", async (e) => {
        const deleteBtn = e.target.closest(".delete-btn");
        if (!deleteBtn || !currentUser || !ensureSupabaseReady()) return;

        if (!isTeacherUser()) {
            showToast("Permission Denied", "Only teachers or advisers can delete behavior records.", "error");
            return;
        }

        const confirmed = await showConfirm(
            "Delete Behavior Record?",
            "This behavior record will be permanently removed.",
            "Delete"
        );
        if (!confirmed) return;

        const recordId = deleteBtn.getAttribute("data-id");
        const { error } = await supabaseClient
            .from("behavior_records")
            .delete()
            .eq("id", recordId);

        if (error) {
            console.error("Error deleting record:", error);
            showToast("Delete Failed", error.message, "error");
            return;
        }

        if (selectedRecordId === String(recordId)) {
            selectedRecordId = null;
        }
        cachedRecords = await fetchSharedRecords();
        renderAll();
        showToast("Record Deleted", "The behavior record has been removed.", "info");
    });
}

// =================================
// SELECT PLACEHOLDER & SECTION DROPDOWNS
// =================================

function enforceSelectPlaceholder(selectEl) {
    if (!selectEl || selectEl.tagName !== "SELECT") return;

    const defaultOpt = selectEl.querySelector('option[value=""]');
    if (defaultOpt) {
        defaultOpt.disabled = true;
        if (!selectEl.value) {
            defaultOpt.selected = true;
            selectEl.value = "";
        }
    }
}

function initAllSelectPlaceholders() {
    document.querySelectorAll("select").forEach((selectEl) => {
        enforceSelectPlaceholder(selectEl);
    });
}

function resetFormWithPlaceholders(formEl) {
    if (!formEl) return;
    formEl.reset();
    formEl.querySelectorAll("select").forEach((selectEl) => {
        selectEl.value = "";
        enforceSelectPlaceholder(selectEl);
    });
}

function normalizeGradeValue(grade) {
    return String(grade || "").replace(/^grade\s*/i, "").trim();
}

function normalizeStrandValue(strand) {
    const clean = String(strand || "").trim().toUpperCase();
    if (clean === "HUMS") return "HUMSS";
    return clean;
}

function getAllowedSections(grade, strand) {
    const cleanGrade = normalizeGradeValue(grade);
    const cleanStrand = normalizeStrandValue(strand);
    if (!cleanGrade || !cleanStrand) return [];
    const list = SECTION_OPTIONS[`${cleanGrade}|${cleanStrand}`] || DEFAULT_SECTIONS;
    return [...list].sort((a, b) => a.localeCompare(b));
}

function populateSectionSelect(gradeEl, strandEl, sectionEl, preferredSection = "") {
    if (!sectionEl || sectionEl.tagName !== "SELECT") return;

    const gradeVal = gradeEl ? gradeEl.value : "";
    const strandVal = strandEl ? strandEl.value : "";
    const sections = getAllowedSections(gradeVal, strandVal);
    const currentVal = preferredSection || sectionEl.value;

    sectionEl.innerHTML = "";

    const placeholderOption = document.createElement("option");
    placeholderOption.value = "";
    placeholderOption.textContent = "Select Section";
    placeholderOption.disabled = true;
    placeholderOption.selected = true;
    sectionEl.appendChild(placeholderOption);

    sections.forEach((sec) => {
        const option = document.createElement("option");
        option.value = sec;
        option.textContent = sec;
        if (sec === currentVal) {
            option.selected = true;
            placeholderOption.selected = false;
        }
        sectionEl.appendChild(option);
    });

    if (!sections.includes(currentVal)) {
        sectionEl.value = "";
        placeholderOption.selected = true;
    }

    enforceSelectPlaceholder(sectionEl);
}

function updateSectionOptions(preferredSection = "") {
    populateSectionSelect(regGradeInput, regStrandInput, regSectionInput, preferredSection);
}

function updateRecordSectionOptions(preferredSection = "") {
    populateSectionSelect(recordGradeInput, recordStrandInput, recordSectionInput, preferredSection);
}

function updateRoleSignupFields() {
    const role = regRoleInput ? regRoleInput.value : "";
    const isParent = role === "Parent";
    const isStudent = role === "Student";
    const isTeacher = role === "Teacher";
    const hideSectionFields = isNonAdviserTeacher();
    const needsSection = requiresSpecificSectionForSignup();

    if (parentFieldsEl) {
        parentFieldsEl.style.display = isParent ? "block" : "none";
    }

    if (parentCodeFieldsEl) {
        parentCodeFieldsEl.style.display = isParent ? "block" : "none";
    }

    if (regStudentNameInput) {
        regStudentNameInput.required = isParent;
        if (!isParent) {
            regStudentNameInput.value = "";
        }
    }

    if (regParentCodeInput) {
        regParentCodeInput.required = isParent && Boolean(parentCodeFieldsEl);
        if (!isParent) {
            regParentCodeInput.value = "";
        }
    }

    if (studentCodeFieldsEl) {
        studentCodeFieldsEl.style.display = isStudent ? "block" : "none";
    }

    if (regStudentCodeInput) {
        regStudentCodeInput.required = isStudent && Boolean(studentCodeFieldsEl);
        if (!isStudent) {
            regStudentCodeInput.value = "";
        }
    }

    if (teacherFieldsEl) {
        teacherFieldsEl.style.display = isTeacher ? "block" : "none";
    }

    if (regTeacherCodeInput) {
        regTeacherCodeInput.required = isTeacher;
        if (!isTeacher) {
            regTeacherCodeInput.value = "";
        }
    }

    if (regTeacherTypeInput) {
        regTeacherTypeInput.required = isTeacher;
        if (!isTeacher) {
            regTeacherTypeInput.value = "";
        }
    }

    if (sectionFieldsEl) {
        sectionFieldsEl.style.display = hideSectionFields ? "none" : "";
    }

    if (hideSectionFields) {
        if (regGradeInput) {
            regGradeInput.value = "";
            enforceSelectPlaceholder(regGradeInput);
        }
        if (regStrandInput) {
            regStrandInput.value = "";
            enforceSelectPlaceholder(regStrandInput);
        }
        if (regSectionInput) {
            regSectionInput.value = "";
            enforceSelectPlaceholder(regSectionInput);
        }
    }

    if (regGradeInput) regGradeInput.required = needsSection;
    if (regStrandInput) regStrandInput.required = needsSection;
    if (regSectionInput) regSectionInput.required = needsSection;

    updateSectionOptions();
}

if (regRoleInput) {
    regRoleInput.addEventListener("change", () => {
        enforceSelectPlaceholder(regRoleInput);
        updateRoleSignupFields();
    });
}

if (regTeacherTypeInput) {
    regTeacherTypeInput.addEventListener("change", () => {
        enforceSelectPlaceholder(regTeacherTypeInput);
        updateRoleSignupFields();
    });
}

if (regGradeInput) {
    regGradeInput.addEventListener("change", () => updateSectionOptions());
    regGradeInput.addEventListener("input", () => updateSectionOptions());
}

if (regStrandInput) {
    regStrandInput.addEventListener("change", () => updateSectionOptions());
    regStrandInput.addEventListener("input", () => updateSectionOptions());
}

if (recordGradeInput) {
    recordGradeInput.addEventListener("change", () => updateRecordSectionOptions());
    recordGradeInput.addEventListener("input", () => updateRecordSectionOptions());
}

if (recordStrandInput) {
    recordStrandInput.addEventListener("change", () => updateRecordSectionOptions());
    recordStrandInput.addEventListener("input", () => updateRecordSectionOptions());
}

initAllSelectPlaceholders();
updateRoleSignupFields();
updateRecordSectionOptions();

// =================================
// CUSTOM TOAST & MODAL ALERTS
// =================================

function showToast(title, message, type = "info") {
    if (!toastContainer) {
        alert(`${title}: ${message}`);
        return;
    }

    const icons = {
        success: "✓",
        error: "✕",
        info: "i"
    };

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-badge">${icons[type] || "i"}</div>
        <div class="toast-body">
            <div class="toast-title">${escapeHTML(title)}</div>
            <div class="toast-text">${escapeHTML(message)}</div>
        </div>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("toast-hide");
        setTimeout(() => toast.remove(), 220);
    }, 3500);
}

function showConfirm(title, message, confirmLabel = "Confirm") {
    return new Promise((resolve) => {
        if (!confirmModal || !confirmTitleEl || !confirmMessageEl || !confirmOkBtn || !confirmCancelBtn) {
            resolve(window.confirm(message));
            return;
        }

        if (isConfirmOpen) {
            resolve(false);
            return;
        }

        isConfirmOpen = true;
        confirmTitleEl.textContent = title;
        confirmMessageEl.textContent = message;
        confirmOkBtn.textContent = confirmLabel;
        confirmModal.classList.add("open");
        confirmOkBtn.focus();

        function cleanup(result) {
            if (!isConfirmOpen) return;
            isConfirmOpen = false;
            confirmModal.classList.remove("open");
            confirmOkBtn.removeEventListener("click", onConfirm);
            confirmCancelBtn.removeEventListener("click", onCancel);
            confirmModal.removeEventListener("click", onBackdrop);
            document.removeEventListener("keydown", onKeyDown);
            resolve(result);
        }

        function onConfirm() {
            cleanup(true);
        }

        function onCancel() {
            cleanup(false);
        }

        function onBackdrop(e) {
            if (e.target === confirmModal) {
                cleanup(false);
            }
        }

        function onKeyDown(e) {
            if (e.key === "Escape") {
                e.preventDefault();
                cleanup(false);
            }
        }

        confirmOkBtn.addEventListener("click", onConfirm);
        confirmCancelBtn.addEventListener("click", onCancel);
        confirmModal.addEventListener("click", onBackdrop);
        document.addEventListener("keydown", onKeyDown);
    });
}

// =================================
// HELPERS & SUPABASE DATA ACCESS
// =================================

function normalizeEmail(email) {
    return (email || "").trim().toLowerCase();
}

function escapeHTML(str = "") {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function mapProfileRow(row) {
    if (!row) return null;
    return {
        id: row.id,
        email: row.email,
        role: row.role,
        teacherType: row.teacher_type || "",
        fullName: row.full_name || "",
        studentName: row.student_name || "",
        grade: row.grade || "",
        strand: row.strand || "",
        section: row.section || "",
        accountPassword: row.account_password || ""
    };
}

async function fetchProfileById(userId) {
    if (!supabaseClient || !userId) return null;
    const { data, error } = await supabaseClient
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

    if (error) {
        console.error("Error fetching profile:", error);
        return null;
    }
    return mapProfileRow(data);
}

async function fetchProfileByEmail(email) {
    if (!supabaseClient || !email) return null;
    const { data, error } = await supabaseClient
        .from("profiles")
        .select("*")
        .eq("email", normalizeEmail(email))
        .maybeSingle();

    if (error) {
        console.error("Error checking existing profile:", error);
        return null;
    }
    return mapProfileRow(data);
}

async function fetchSharedRecords() {
    if (!supabaseClient) return [];

    const { data: recordsData, error: recordsError } = await supabaseClient
        .from("behavior_records")
        .select("*")
        .order("inserted_at", { ascending: false });

    if (recordsError) {
        console.error("Error loading records:", recordsError);
        showToast("Sync Error", "Could not load behavior records from Supabase.", "error");
        return [];
    }

    const { data: feedbackData, error: feedbackError } = await supabaseClient
        .from("parent_feedback")
        .select("*")
        .order("inserted_at", { ascending: true });

    if (feedbackError) {
        console.error("Error loading parent feedback:", feedbackError);
    }

    const feedbackByRecord = new Map();
    (feedbackData || []).forEach((fb) => {
        const list = feedbackByRecord.get(fb.record_id) || [];
        list.push({
            id: fb.id,
            parentName: fb.parent_name,
            rating: fb.rating,
            comment: fb.comment,
            createdAt: fb.created_at
        });
        feedbackByRecord.set(fb.record_id, list);
    });

    return (recordsData || []).map((rec) => ({
        id: rec.id,
        studentName: rec.student_name,
        grade: rec.grade || "",
        strand: rec.strand || "",
        section: rec.section || "",
        behaviorCategory: rec.behavior_category || "",
        rating: rec.rating || "Standard",
        recordType: rec.record_type || "Positive",
        comment: rec.comment || "",
        teacherName: rec.teacher_name || "",
        teacherType: rec.teacher_type || "",
        createdAt: rec.created_at || "",
        parentFeedback: feedbackByRecord.get(rec.id) || []
    }));
}

function getVisibleRecordsForUser(user) {
    return cachedRecords;
}

// =================================
// PAGE & TAB NAVIGATION
// =================================

function updateAboutAuthButtons() {
    const loggedIn = Boolean(currentUser);
    if (goToLoginBtn) goToLoginBtn.style.display = loggedIn ? "none" : "";
    if (goToSignupBtn) goToSignupBtn.style.display = loggedIn ? "none" : "";
    if (aboutDashboardBtn) aboutDashboardBtn.style.display = loggedIn ? "" : "none";
}

function showAuthPage(pageName) {
    setSidebarOpen(false);
    setNotificationPanelOpen(false);
    resetPasswordVisibility();

    if (dashboardPage) {
        dashboardPage.classList.remove("active");
        dashboardPage.style.display = "none";
    }

    if (aboutPage) {
        aboutPage.classList.remove("active");
        aboutPage.style.display = "none";
    }

    if (pageName === "about") {
        if (loginPage) {
            loginPage.classList.remove("active");
            loginPage.style.display = "none";
        }
        if (signupPage) {
            signupPage.classList.remove("active");
            signupPage.style.display = "none";
        }
        if (aboutPage) {
            aboutPage.classList.add("active");
            aboutPage.style.display = "block";
        }
        updateAboutAuthButtons();
        syncDocumentTitle("about");
    } else if (pageName === "signup") {
        if (loginPage) {
            loginPage.classList.remove("active");
            loginPage.style.display = "none";
        }
        if (signupPage) {
            signupPage.classList.add("active");
            signupPage.style.display = "flex";
        }
        initAllSelectPlaceholders();
        updateRoleSignupFields();
        syncDocumentTitle("signup");
    } else {
        if (signupPage) {
            signupPage.classList.remove("active");
            signupPage.style.display = "none";
        }
        if (loginPage) {
            loginPage.classList.add("active");
            loginPage.style.display = "flex";
        }
        syncDocumentTitle("login");
    }

    window.scrollTo({ top: 0, behavior: "instant" });
}

function formatUserLabel(user) {
    if (isHeadUser(user)) {
        return `${user.fullName} [Head Account]`;
    }

    const role = user.role || "Student";
    const teacherType = getTeacherAssignment(user);
    const roleBadge = teacherType ? `${role} • ${teacherType}` : role;
    const omitClassForNonAdviser = isTeacherUser(user) && (teacherType === "Guidance" || teacherType === "Substitute Teacher");

    const classLabel = omitClassForNonAdviser
        ? ""
        : [
            user.grade ? `Grade ${normalizeGradeValue(user.grade)}` : "",
            user.strand || "",
            user.section || ""
        ].filter(Boolean).join(" • ");

    const detailParts = [];
    if (role === "Parent" && user.studentName) {
        detailParts.push(`Student: ${user.studentName}`);
    }
    if (classLabel) {
        detailParts.push(classLabel);
    }

    return detailParts.length > 0
        ? `${user.fullName} [${roleBadge}] (${detailParts.join(" • ")})`
        : `${user.fullName} [${roleBadge}]`;
}

async function showDashboard(user) {
    currentUser = user;
    resetPasswordVisibility();
    updateAboutAuthButtons();
    ensureHeadAdminUI();

    if (loginPage) {
        loginPage.classList.remove("active");
        loginPage.style.display = "none";
    }
    if (signupPage) {
        signupPage.classList.remove("active");
        signupPage.style.display = "none";
    }
    if (aboutPage) {
        aboutPage.classList.remove("active");
        aboutPage.style.display = "none";
    }
    if (dashboardPage) {
        dashboardPage.classList.add("active");
        dashboardPage.style.display = "block";
    }

    if (teacherNameEl) {
        teacherNameEl.textContent = formatUserLabel(user);
    }

    applyRolePermissions(user);
    setDashboardFilter("all");
    switchTab("dashboard");
    cachedRecords = await fetchSharedRecords();
    if (isHeadUser(user)) {
        cachedProfiles = await fetchAllProfiles();
        renderManageAccounts();
    }
    renderAll();
    renderNotifications(true);
    setupRealtimeNotifications();
}

function switchTab(tabName) {
    setSidebarOpen(false);
    ensureHeadAdminUI();

    if (tabName === "add" && !isTeacherUser()) {
        showToast("Teacher Only", "Only teachers or advisers can add behavior records.", "error");
        tabName = "dashboard";
    }

    if (tabName === "manageAccounts" && !isHeadUser()) {
        showToast("Admin Only", "Only the Head Account can manage user accounts.", "error");
        tabName = "dashboard";
    }

    const tabs = [
        { btn: dashboardBtn, section: dashboardContent, key: "dashboard" },
        { btn: addRecordBtn, section: addRecordContent, key: "add" },
        { btn: recordsBtn, section: recordsContent, key: "records" },
        { btn: myRecordsBtn, section: myRecordsContent, key: "myRecords" },
        { btn: manageAccountsBtn, section: manageAccountsContent, key: "manageAccounts" }
    ];

    let activeSection = dashboardContent;

    tabs.forEach(({ btn, section, key }) => {
        const isTarget = key === tabName;
        if (btn) btn.classList.toggle("active-nav", isTarget);
        if (section) {
            section.classList.toggle("active-content", isTarget);
            if (isTarget) activeSection = section;
        }
    });

    syncDocumentTitle("dashboard", activeSection);

    if (tabName === "add") {
        initAllSelectPlaceholders();
        updateRecordSectionOptions();
    }
}

if (goToSignup) {
    goToSignup.addEventListener("click", (e) => {
        e.preventDefault();
        if (loginForm) loginForm.reset();
        showAuthPage("signup");
    });
}

if (goToLogin) {
    goToLogin.addEventListener("click", (e) => {
        e.preventDefault();
        resetFormWithPlaceholders(signupForm);
        updateRoleSignupFields();
        showAuthPage("login");
    });
}

if (backToAboutFromLogin) {
    backToAboutFromLogin.addEventListener("click", (e) => {
        e.preventDefault();
        showAuthPage("about");
    });
}

if (backToAboutFromSignup) {
    backToAboutFromSignup.addEventListener("click", (e) => {
        e.preventDefault();
        showAuthPage("about");
    });
}

if (goToLoginBtn) {
    goToLoginBtn.addEventListener("click", () => showAuthPage("login"));
}

if (goToSignupBtn) {
    goToSignupBtn.addEventListener("click", () => showAuthPage("signup"));
}

if (heroLoginBtn) {
    heroLoginBtn.addEventListener("click", async () => {
        if (currentUser) {
            await showDashboard(currentUser);
        } else {
            showAuthPage("login");
        }
    });
}

if (aboutNavBtn) {
    aboutNavBtn.addEventListener("click", () => showAuthPage("about"));
}

if (aboutDashboardBtn) {
    aboutDashboardBtn.addEventListener("click", async () => {
        if (currentUser) {
            await showDashboard(currentUser);
        } else {
            showAuthPage("login");
        }
    });
}

document.querySelectorAll(".guide-nav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".guide-nav .nav-link").forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
    });
});

if (dashboardBtn) {
    dashboardBtn.addEventListener("click", async () => {
        setDashboardFilter("all");
        switchTab("dashboard");
        cachedRecords = await fetchSharedRecords();
        renderAll();
        renderNotifications(true);
    });
}

if (addRecordBtn) {
    addRecordBtn.addEventListener("click", () => {
        if (!isTeacherUser()) {
            showToast("Teacher Only", "Only teachers or advisers can add behavior records.", "error");
            return;
        }
        switchTab("add");
    });
}

if (recordsBtn) {
    recordsBtn.addEventListener("click", async () => {
        switchTab("records");
        cachedRecords = await fetchSharedRecords();
        renderFilteredRecords();
        renderNotifications(true);
    });
}

if (myRecordsBtn) {
    myRecordsBtn.addEventListener("click", async () => {
        switchTab("myRecords");
        cachedRecords = await fetchSharedRecords();
        renderMyRecords();
        renderNotifications(true);
    });
}

if (quickAddBtn) {
    quickAddBtn.addEventListener("click", () => {
        if (!isTeacherUser()) {
            showToast("Teacher Only", "Only teachers or advisers can add behavior records.", "error");
            return;
        }
        switchTab("add");
    });
}

// =================================
// AUTHENTICATION (HEAD ACCOUNT + SUPABASE AUTH)
// =================================

if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!ensureSupabaseReady()) return;

        const fullNameEl = document.getElementById("regFullName") || document.getElementById("signupName");
        const emailEl = document.getElementById("regUsername") || document.getElementById("signupEmail");
        const passwordEl = document.getElementById("regPassword") || document.getElementById("signupPassword");
        const confirmPasswordEl = document.getElementById("regConfirmPassword") || document.getElementById("signupConfirmPassword");

        const role = regRoleInput ? regRoleInput.value.trim() : "";
        const fullName = fullNameEl ? fullNameEl.value.trim() : "";
        const studentName = regStudentNameInput ? regStudentNameInput.value.trim() : "";
        const parentCode = regParentCodeInput ? regParentCodeInput.value.trim() : "";
        const studentCode = regStudentCodeInput ? regStudentCodeInput.value.trim() : "";
        const teacherCode = regTeacherCodeInput ? regTeacherCodeInput.value.trim() : "";
        const teacherType = role === "Teacher" ? (regTeacherTypeInput ? regTeacherTypeInput.value.trim() : "") : "";
        const omitClassForNonAdviser = role === "Teacher" && (teacherType === "Guidance" || teacherType === "Substitute Teacher");
        const needsSection = requiresSpecificSectionForSignup();

        const grade = omitClassForNonAdviser ? "" : (regGradeInput ? normalizeGradeValue(regGradeInput.value) : "");
        const strand = omitClassForNonAdviser ? "" : (regStrandInput ? normalizeStrandValue(regStrandInput.value) : "");
        const section = omitClassForNonAdviser ? "" : (regSectionInput ? regSectionInput.value.trim() : "");

        const email = normalizeEmail(emailEl ? emailEl.value : "");
        const password = passwordEl ? passwordEl.value : "";
        const confirmPassword = confirmPasswordEl ? confirmPasswordEl.value : "";

        if (email === HEAD_ACCOUNT.email) {
            showToast("Reserved Email", "This email belongs to the built-in Head Account.", "error");
            return;
        }

        if (!role || (role !== "Teacher" && role !== "Parent" && role !== "Student")) {
            showToast("Role Required", "Please select Teacher, Parent, or Student.", "error");
            return;
        }

        if (role === "Teacher" && !teacherType) {
            showToast("Teacher Assignment Required", "Please select Class Adviser, Guidance, or Substitute Teacher.", "error");
            return;
        }

        if (role === "Parent" && !studentName) {
            showToast("Student Name Required", "Please enter your student's name.", "error");
            return;
        }

        if (needsSection && (!grade || !strand || !section)) {
            showToast("Missing Section Details", "Please select the required grade, strand, and section.", "error");
            return;
        }

        if (!email.endsWith(REQUIRED_DOMAIN)) {
            showToast("Invalid Email Domain", `Please use a valid ${REQUIRED_DOMAIN} address.`, "error");
            return;
        }

        if (password.length < 6) {
            showToast("Weak Password", "Password must be at least 6 characters long.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showToast("Password Mismatch", "Passwords do not match. Please re-enter them.", "error");
            return;
        }

        if (role === "Teacher" && (!teacherCode || teacherCode !== TEACHER_ACCESS_CODE)) {
            showToast("Unauthorized Teacher Sign-Up", "Invalid teacher/adviser access code.", "error");
            return;
        }

        if (role === "Parent" && regParentCodeInput && (!parentCode || parentCode !== PARENT_ACCESS_CODE)) {
            showToast("Invalid Parent Code", "Invalid parent access code.", "error");
            return;
        }

        if (role === "Student" && regStudentCodeInput && (!studentCode || studentCode !== STUDENT_ACCESS_CODE)) {
            showToast("Invalid Student Code", "Invalid student access code.", "error");
            return;
        }

        const existingProfile = await fetchProfileByEmail(email);
        if (existingProfile) {
            const existingRole = normalizeEmail(existingProfile.role);
            if ((existingRole === "parent" || existingRole === "student") && role === "Teacher") {
                showToast("Role Restricted", "A registered parent or student account cannot be converted into a teacher account.", "error");
                return;
            }
            showToast("Account Exists", "This email is already registered. Please log in instead.", "error");
            return;
        }

        const { data: authData, error: signUpError } = await supabaseClient.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    role
                }
            }
        });

        if (signUpError) {
            showToast("Sign-Up Failed", signUpError.message, "error");
            return;
        }

        const authUser = authData?.user;
        if (!authUser) {
            showToast("Check Email", "Please confirm your school email address to finish registration.", "info");
            showAuthPage("login");
            return;
        }

        const profilePayload = {
            id: authUser.id,
            email,
            role,
            teacher_type: role === "Teacher" ? teacherType : "",
            full_name: fullName,
            student_name: role === "Parent" ? studentName : "",
            grade,
            strand,
            section,
            account_password: password
        };

        const { error: profileError } = await supabaseClient
            .from("profiles")
            .insert(profilePayload);

        if (profileError) {
            console.error("Error saving profile:", profileError);
            showToast("Profile Error", "Account created, but saving profile details failed.", "error");
            return;
        }

        resetFormWithPlaceholders(signupForm);
        updateRoleSignupFields();
        await showDashboard(mapProfileRow(profilePayload));
        showToast("Account Created", `Welcome to StudentPulse, ${fullName}!`, "success");
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = normalizeEmail(usernameInput ? usernameInput.value : "");
        const password = passwordInput ? passwordInput.value : "";

        // Direct Head Account login (no Supabase Auth sign-up required)
        if (email === HEAD_ACCOUNT.email) {
            if (password !== HEAD_ACCOUNT.password) {
                showToast("Login Failed", "Incorrect password for Head Account.", "error");
                return;
            }
            setHeadSessionActive(true);
            loginForm.reset();
            await showDashboard({ ...HEAD_ACCOUNT });
            showToast("Head Account Active", "Signed in with full administrative access.", "success");
            return;
        }

        if (!ensureSupabaseReady()) return;

        const { data: authData, error: signInError } = await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

        if (signInError || !authData?.user) {
            showToast("Login Failed", signInError?.message || "Incorrect email or password.", "error");
            return;
        }

        // Keep account_password synced for Head Account visibility
        await supabaseClient
            .from("profiles")
            .update({ account_password: password })
            .eq("id", authData.user.id);

        const profile = await fetchProfileById(authData.user.id);
        const activeUser = profile || {
            id: authData.user.id,
            email,
            role: authData.user.user_metadata?.role || "Student",
            teacherType: "",
            fullName: authData.user.user_metadata?.full_name || email,
            studentName: "",
            grade: "",
            strand: "",
            section: "",
            accountPassword: password
        };

        loginForm.reset();
        await showDashboard(activeUser);
        showToast("Welcome Back", `Signed in as ${activeUser.fullName}.`, "success");
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        const confirmed = await showConfirm(
            "Log Out?",
            "Are you sure you want to sign out of StudentPulse?",
            "Logout"
        );
        if (!confirmed) return;

        setHeadSessionActive(false);

        if (supabaseClient) {
            if (realtimeChannel) {
                supabaseClient.removeChannel(realtimeChannel);
                realtimeChannel = null;
            }
            await supabaseClient.auth.signOut();
        }

        setSidebarOpen(false);
        setNotificationPanelOpen(false);
        selectedRecordId = null;
        activeDashboardFilter = "all";
        currentUser = null;
        cachedRecords = [];
        cachedProfiles = [];
        lastAnnouncedIds.clear();
        if (notificationWrapperEl) notificationWrapperEl.style.display = "none";
        updateAboutAuthButtons();
        if (searchInput) searchInput.value = "";
        if (myRecordsSearchInput) myRecordsSearchInput.value = "";
        showAuthPage("login");
        showToast("Logged Out", "You have been signed out safely.", "info");
    });
}

// =================================
// BEHAVIOR RECORDS & PARENT FEEDBACK
// =================================

function renderParentFeedbackMarkup(record) {
    const list = Array.isArray(record.parentFeedback) ? record.parentFeedback : [];
    const itemsHtml = list.length > 0
        ? `<div class="parent-feedback-list">${list.map((fb) => `
            <div class="parent-feedback-item">
                <div class="parent-feedback-meta">${escapeHTML(fb.parentName)} • Rating: ${escapeHTML(fb.rating)}/5</div>
                <div>${escapeHTML(fb.comment)}</div>
            </div>
        `).join("")}</div>`
        : "";

    const formHtml = isParentUser()
        ? `<form class="parent-feedback-form" data-record-id="${escapeHTML(record.id)}">
            <select class="parent-rating-select" required>
                <option value="">Rate (1-5)</option>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Fair</option>
                <option value="2">2 - Needs Follow-up</option>
                <option value="1">1 - Urgent</option>
            </select>
            <input type="text" class="parent-comment-input" placeholder="Write a comment for the adviser..." required>
            <button type="submit" class="small-btn">Post Rating &amp; Comment</button>
        </form>`
        : "";

    if (!itemsHtml && !formHtml) return "";

    return `
        <div class="parent-feedback-box">
            ${itemsHtml}
            ${formHtml}
        </div>
    `;
}

function createRecordMarkup(record, includeDelete = false) {
    const typeClass = (record.recordType || "").toLowerCase();
    const isSelected = Boolean(selectedRecordId) && String(record.id) === String(selectedRecordId);
    const canDelete = includeDelete && isTeacherUser();
    const deleteButtonHtml = canDelete
        ? `<button type="button" class="delete-btn" data-id="${escapeHTML(record.id)}">Delete</button>`
        : "";
    const roleCardClass = isParentUser() ? "parent-view" : (isStudentUser() ? "student-view" : "");
    const classSummary = [
        record.grade ? `Grade ${normalizeGradeValue(record.grade)}` : "",
        record.strand || "",
        record.section || ""
    ].filter(Boolean).join(" • ");
    const recorderLabel = record.teacherName
        ? ` by ${escapeHTML(record.teacherName)}${record.teacherType ? ` (${escapeHTML(record.teacherType)})` : ""}`
        : "";

    return `
        <div class="record-card ${escapeHTML(typeClass)} ${roleCardClass}${isSelected ? " selected" : ""}" data-record-id="${escapeHTML(record.id)}" aria-selected="${isSelected ? "true" : "false"}">
            <h3>${escapeHTML(record.studentName)} — ${escapeHTML(classSummary || record.section)}</h3>
            <p><strong>Type:</strong> ${escapeHTML(record.recordType)} | <strong>Category:</strong> ${escapeHTML(record.behaviorCategory)} | <strong>Rating:</strong> ${escapeHTML(record.rating)}</p>
            <p>${escapeHTML(record.comment)}</p>
            <div class="record-date">Recorded on ${escapeHTML(record.createdAt)}${recorderLabel}</div>
            ${deleteButtonHtml}
            ${renderParentFeedbackMarkup(record)}
        </div>
    `;
}

function renderAll() {
    if (!currentUser) return;

    applyRolePermissions(currentUser);
    const records = getVisibleRecordsForUser(currentUser);
    const positiveCount = records.filter((r) => r.recordType === "Positive").length;
    const concernCount = records.filter((r) => r.recordType === "Concern" || r.recordType === "Offense").length;

    if (totalRecordsEl) totalRecordsEl.textContent = String(records.length);
    if (positiveRecordsEl) positiveRecordsEl.textContent = String(positiveCount);
    if (concernRecordsEl) concernRecordsEl.textContent = String(concernCount);

    renderRecentDashboardRecords();
    renderFilteredRecords();
    renderMyRecords();
    renderNotifications(false);
}

function renderFilteredRecords() {
    if (!currentUser || !allRecordsEl) return;

    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const records = getVisibleRecordsForUser(currentUser);
    const filtered = query
        ? records.filter((rec) =>
            String(rec.studentName || "").toLowerCase().includes(query) ||
            String(rec.grade || "").toLowerCase().includes(query) ||
            String(rec.strand || "").toLowerCase().includes(query) ||
            String(rec.section || "").toLowerCase().includes(query) ||
            String(rec.behaviorCategory || "").toLowerCase().includes(query) ||
            String(rec.teacherType || "").toLowerCase().includes(query) ||
            String(rec.comment || "").toLowerCase().includes(query)
        )
        : records;

    allRecordsEl.innerHTML = filtered.length === 0
        ? `<div class="empty-message">No records found.</div>`
        : filtered.map((rec) => createRecordMarkup(rec, true)).join("");
    syncSelectedRecordCards();
}

if (searchInput) {
    searchInput.addEventListener("input", () => {
        renderFilteredRecords();
    });
}

if (behaviorForm) {
    behaviorForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!currentUser || !ensureSupabaseReady()) return;

        if (!isTeacherUser()) {
            showToast("Permission Denied", "Only teachers or advisers can add behavior records.", "error");
            return;
        }

        const studentNameEl = document.getElementById("studentName");
        const gradeVal = recordGradeInput ? normalizeGradeValue(recordGradeInput.value) : "";
        const strandVal = recordStrandInput ? normalizeStrandValue(recordStrandInput.value) : "";
        const sectionVal = recordSectionInput ? recordSectionInput.value.trim() : "";
        const behaviorCategoryEl = document.getElementById("behaviorCategory") || document.getElementById("behaviorType");
        const ratingEl = document.getElementById("rating");
        const recordTypeEl = document.getElementById("recordType") || document.getElementById("behaviorType");
        const commentEl = document.getElementById("comment") || document.getElementById("behaviorNotes");

        const studentName = studentNameEl ? studentNameEl.value.trim() : "";
        const behaviorCategory = behaviorCategoryEl ? behaviorCategoryEl.value : "";
        const rating = ratingEl ? ratingEl.value : "Standard";
        const recordType = recordTypeEl ? recordTypeEl.value : "Positive";
        const comment = commentEl ? commentEl.value.trim() : "";

        if (!studentName || !gradeVal || !strandVal || !sectionVal || !behaviorCategory || !comment) {
            showToast("Incomplete Record", "Please select Grade, Strand, Section, and fill out all fields.", "error");
            return;
        }

        const { error: insertError } = await supabaseClient
            .from("behavior_records")
            .insert({
                student_name: studentName,
                grade: gradeVal,
                strand: strandVal,
                section: sectionVal,
                behavior_category: behaviorCategory,
                rating,
                record_type: recordType,
                comment,
                teacher_name: currentUser.fullName,
                teacher_type: getTeacherAssignment(currentUser),
                created_at: new Date().toLocaleString()
            });

        if (insertError) {
            console.error("Error inserting record:", insertError);
            showToast("Save Failed", insertError.message, "error");
            return;
        }

        resetFormWithPlaceholders(behaviorForm);
        updateRecordSectionOptions();
        await showDashboard(currentUser);
        showToast("Record Saved", `Behavior record for ${studentName} has been added.`, "success");
    });
}

function handleParentFeedbackSubmit(e) {
    const form = e.target.closest(".parent-feedback-form");
    if (!form) return;

    e.preventDefault();
    if (!isParentUser()) {
        showToast("Parent Only", "Only parent accounts can rate and comment on behavior posts.", "error");
        return;
    }
    if (!ensureSupabaseReady()) return;

    const recordId = form.getAttribute("data-record-id");
    const ratingSelect = form.querySelector(".parent-rating-select");
    const commentInput = form.querySelector(".parent-comment-input");
    const rating = ratingSelect ? ratingSelect.value : "";
    const comment = commentInput ? commentInput.value.trim() : "";

    if (!rating || !comment) {
        showToast("Missing Feedback", "Please select a rating and write a comment.", "error");
        return;
    }

    supabaseClient
        .from("parent_feedback")
        .insert({
            record_id: recordId,
            parent_name: currentUser.fullName,
            rating,
            comment,
            created_at: new Date().toLocaleString()
        })
        .then(async ({ error }) => {
            if (error) {
                console.error("Error posting parent feedback:", error);
                showToast("Feedback Failed", error.message, "error");
                return;
            }
            cachedRecords = await fetchSharedRecords();
            renderAll();
            showToast("Feedback Posted", "Your rating and comment have been saved.", "success");
        });
}

if (recentRecordsEl) {
    attachRecordCardClickHandlers(recentRecordsEl);
    recentRecordsEl.addEventListener("submit", handleParentFeedbackSubmit);
}

if (allRecordsEl) {
    attachRecordCardClickHandlers(allRecordsEl);
    allRecordsEl.addEventListener("submit", handleParentFeedbackSubmit);

    allRecordsEl.addEventListener("click", async (e) => {
        const deleteBtn = e.target.closest(".delete-btn");
        if (!deleteBtn || !currentUser || !ensureSupabaseReady()) return;

        if (!isTeacherUser()) {
            showToast("Permission Denied", "Only teachers or advisers can delete behavior records.", "error");
            return;
        }

        const confirmed = await showConfirm(
            "Delete Behavior Record?",
            "This behavior record will be permanently removed.",
            "Delete"
        );
        if (!confirmed) return;

        const recordId = deleteBtn.getAttribute("data-id");
        const { error } = await supabaseClient
            .from("behavior_records")
            .delete()
            .eq("id", recordId);

        if (error) {
            console.error("Error deleting record:", error);
            showToast("Delete Failed", error.message, "error");
            return;
        }

        if (selectedRecordId === String(recordId)) {
            selectedRecordId = null;
        }
        cachedRecords = await fetchSharedRecords();
        renderAll();
        showToast("Record Deleted", "The behavior record has been removed.", "info");
    });
}

if (clearAllBtn) {
    clearAllBtn.addEventListener("click", async () => {
        if (!currentUser || !ensureSupabaseReady()) return;

        if (!isTeacherUser()) {
            showToast("Permission Denied", "Only teachers or advisers can clear behavior records.", "error");
            return;
        }

        if (cachedRecords.length === 0) {
            showToast("Nothing to Clear", "There are no saved behavior records to delete.", "info");
            return;
        }

        const confirmed = await showConfirm(
            "Clear All Records?",
            "This will permanently delete all saved behavior records.",
            "Clear All"
        );
        if (!confirmed) return;

        const { error } = await supabaseClient
            .from("behavior_records")
            .delete()
            .not("id", "is", null);

        if (error) {
            console.error("Error clearing records:", error);
            showToast("Clear Failed", error.message, "error");
            return;
        }

        selectedRecordId = null;
        cachedRecords = [];
        renderAll();
        showToast("All Records Cleared", "The behavior records list is now empty.", "info");
    });
}

// =================================
// INITIALIZE APP & RESTORE SESSION
// =================================

(async function initApp() {
    applyTheme(getSavedTheme());
    updateAboutAuthButtons();

    // Auto-restore Head Account session without requiring Supabase login
    if (hasStoredHeadSession()) {
        await showDashboard({ ...HEAD_ACCOUNT });
        return;
    }

    if (!supabaseClient) {
        showAuthPage("login");
        return;
    }

    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session?.user) {
        const profile = await fetchProfileById(session.user.id);
        const activeUser = profile || {
            id: session.user.id,
            email: session.user.email || "",
            role: session.user.user_metadata?.role || "Student",
            teacherType: "",
            fullName: session.user.user_metadata?.full_name || session.user.email || "User",
            studentName: "",
            grade: "",
            strand: "",
            section: "",
            accountPassword: ""
        };
        await showDashboard(activeUser);
        return;
    }

    showAuthPage("login");
})();
