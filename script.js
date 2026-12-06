// =================================
// STUDENTPULSE - JAVASCRIPT (SUPABASE)
// =================================

const SUPABASE_URL = "https://llalnewfgdqggkwyfhii.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_0s886tCZ9gef7iJVY8AF7w_yYyYraPu";

const supabaseClient = (window.supabase && SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("YOUR_PROJECT_REF"))
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

const STORAGE_KEYS = {
    THEME: "studentpulse_theme_v1"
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
const quickAddBtn = document.getElementById("quickAddBtn");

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

let currentUser = null;
let cachedRecords = [];
let isConfirmOpen = false;

function ensureSupabaseReady() {
    if (!supabaseClient) {
        showToast("Supabase Not Configured", "Add your Supabase URL and publishable key in script.js.", "error");
        return false;
    }
    return true;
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
    return String(user?.role || "").toLowerCase() === "teacher";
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
    const canManageRecords = isTeacherUser(user);

    if (addRecordBtn) {
        addRecordBtn.style.display = canManageRecords ? "" : "none";
    }
    if (quickAddBtn) {
        quickAddBtn.style.display = canManageRecords ? "" : "none";
    }
    if (clearAllBtn) {
        clearAllBtn.style.display = canManageRecords ? "" : "none";
    }
    if (addRecordContent && !canManageRecords) {
        addRecordContent.classList.remove("active-content");
    }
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
    }, 3200);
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
        section: row.section || ""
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
    const records = cachedRecords;
    if (!user || isTeacherUser(user)) {
        return records;
    }

    if (isStudentUser(user)) {
        const studentFullName = String(user.fullName || "").trim().toLowerCase();
        const studentGrade = normalizeGradeValue(user.grade);
        const studentStrand = normalizeStrandValue(user.strand);
        const studentSection = String(user.section || "").trim().toLowerCase();

        return records.filter((rec) => {
            const matchesName = studentFullName && String(rec.studentName || "").trim().toLowerCase() === studentFullName;
            if (!matchesName) return false;

            const matchesGrade = !studentGrade || !rec.grade || normalizeGradeValue(rec.grade) === studentGrade;
            const matchesStrand = !studentStrand || !rec.strand || normalizeStrandValue(rec.strand) === studentStrand;
            const matchesSection = !studentSection || !rec.section || String(rec.section || "").trim().toLowerCase() === studentSection;
            return matchesGrade && matchesStrand && matchesSection;
        });
    }

    const parentStudent = String(user.studentName || "").trim().toLowerCase();
    const parentSection = String(user.section || "").trim().toLowerCase();

    return records.filter((rec) => {
        const matchesStudent = parentStudent && String(rec.studentName || "").trim().toLowerCase() === parentStudent;
        const matchesSection = parentSection && String(rec.section || "").trim().toLowerCase() === parentSection;
        return matchesStudent || matchesSection;
    });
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
    switchTab("dashboard");
    cachedRecords = await fetchSharedRecords();
    renderAll();
}

function switchTab(tabName) {
    setSidebarOpen(false);

    if (tabName === "add" && !isTeacherUser()) {
        showToast("Teacher Only", "Only teachers or advisers can add behavior records.", "error");
        tabName = "dashboard";
    }

    const tabs = [
        { btn: dashboardBtn, section: dashboardContent, key: "dashboard" },
        { btn: addRecordBtn, section: addRecordContent, key: "add" },
        { btn: recordsBtn, section: recordsContent, key: "records" }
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
        switchTab("dashboard");
        cachedRecords = await fetchSharedRecords();
        renderAll();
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
// AUTHENTICATION (SUPABASE AUTH)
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
            section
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
        if (!ensureSupabaseReady()) return;

        const email = normalizeEmail(usernameInput ? usernameInput.value : "");
        const password = passwordInput ? passwordInput.value : "";

        const { data: authData, error: signInError } = await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

        if (signInError || !authData?.user) {
            showToast("Login Failed", signInError?.message || "Incorrect email or password.", "error");
            return;
        }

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
            section: ""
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

        if (supabaseClient) {
            await supabaseClient.auth.signOut();
        }

        setSidebarOpen(false);
        currentUser = null;
        cachedRecords = [];
        updateAboutAuthButtons();
        if (searchInput) searchInput.value = "";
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
        <div class="record-card ${escapeHTML(typeClass)} ${roleCardClass}">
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

    const recent = records.slice(0, 5);
    if (recentRecordsEl) {
        recentRecordsEl.innerHTML = recent.length === 0
            ? `<div class="empty-message">No behavior records yet.</div>`
            : recent.map((rec) => createRecordMarkup(rec, false)).join("");
    }

    renderFilteredRecords();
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
    recentRecordsEl.addEventListener("submit", handleParentFeedbackSubmit);
}

if (allRecordsEl) {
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
            section: ""
        };
        await showDashboard(activeUser);
        return;
    }

    showAuthPage("login");
})();