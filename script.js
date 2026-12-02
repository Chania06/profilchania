const menuItems = [
    {id:"academic", name:"Akademik", icon:"▤"},
    {id:"schedule", name:"Jadwal Kuliah", icon:"▦"},
    {id:"tasks", name:"Manajemen Tugas", icon:"✓"},
    {id:"profile", name:"Profil Mahasiswa", icon:"♙"},
    {id:"activities", name:"Kegiatan Mahasiswa", icon:"✧"}
];

const palette = [
    "#f3e2a0",
    "#dce5cf",
    "#f6dccb",
    "#e9e2f2",
    "#fff2c7"
];

let page = "home";
let semester = 1;

let subjects = [
    "Perancangan Aplikasi Mobile",
    "Machine Learning",
    "Pengolahan Citra Digital",
    "Komputasi Awan",
    "Kecerdasan Buatan"
];

let tasks = [
    {
        name: "Desain UI Aplikasi",
        date: "2026-11-28",
        done: false
    },
    {
        name: "Laporan Computer Vision",
        date: "2026-11-30",
        done: false
    },
    {
        name: "Proyek Database",
        date: "2026-12-02",
        done: true
    }
];

let activities = [
    "Seminar Teknologi",
    "Workshop Kampus",
    "Kegiatan Organisasi"
];

const schedule = [
    ["Senin", "09.00", "Pengolahan Citra Digital", "A201"],
    ["Selasa", "10.00", "Machine Learning", "B102"],
    ["Rabu", "13.00", "Perancangan Aplikasi Mobile", "A301"],
    ["Kamis", "09.00", "Komputasi Awan", "B201"],
    ["Jumat", "10.00", "Sistem Operasi", "A202"]
];

const el = id => document.getElementById(id);

const safe = s => String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[c]));

function dateLabel(value) {
    if (!value || value === "Belum ditentukan") {
        return "Belum ditentukan";
    }

    const d = new Date(value + "T00:00:00");

    return d.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

function toast(message) {
    el("toast").textContent = message;
    el("toast").classList.add("show");

    setTimeout(() => {
        el("toast").classList.remove("show");
    }, 2200);
}

function section(title, subtitle) {
    return `
        <div class="section-head">
            <div>
                <h2>${title}</h2>
                <p>${subtitle}</p>
            </div>
        </div>
    `;
}

function heading(kicker, title, subtitle) {
    return `
        <div class="page-heading">
            <div class="eyebrow">${kicker}</div>
            <h1>${title}</h1>
            <p class="subtitle">${subtitle}</p>
        </div>
    `;
}

/* MENU DROPDOWN */
function renderMenu() {
    el("menuPopup").innerHTML = menuItems.map(m => `
        <button class="menu-item" data-go="${m.id}">
            <span>${m.icon}</span>
            ${m.name}
        </button>
    `).join("");

    el("menuPopup")
        .querySelectorAll("[data-go]")
        .forEach(b => {
            b.addEventListener("click", () => go(b.dataset.go));
        });
}

/* PINDAH HALAMAN */
function go(next) {
    page = next;

    el("menuPopup").classList.remove("open");

    render();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* BERANDA */
function home() {
    const done = tasks.filter(t => t.done).length;

    return `
        <section class="hero">
            <div class="eyebrow">Student life / 2026</div>

            <h1>Hai Chania!</h1>

            <p>
                Selamat datang kembali di ruang akademikmu.
                Yuk, jalani hari ini dengan semangat dan langkah
                kecil yang konsisten.
            </p>

            <div class="hero-bottom">
                <span class="pill">SEMESTER ${semester}</span>
                <span class="hero-note">☼ Make today count</span>
            </div>
        </section>

        ${section("Overview", "Ringkasan aktivitas akademikmu.")}

        <div class="stats">
            <div class="stat">
                <div class="stat-icon">▤</div>
                <div>
                    <div class="stat-num">${subjects.length}</div>
                    <div class="stat-label">Mata Kuliah</div>
                </div>
            </div>

            <div class="stat">
                <div class="stat-icon">✎</div>
                <div>
                    <div class="stat-num">${tasks.length}</div>
                    <div class="stat-label">Total Tugas</div>
                </div>
            </div>

            <div class="stat">
                <div class="stat-icon">✓</div>
                <div>
                    <div class="stat-num">${done}</div>
                    <div class="stat-label">Tugas Selesai</div>
                </div>
            </div>
        </div>

        <div class="home-lower">
            <div>
                ${section("Explore", "Semua kebutuhan kuliahmu.")}

                <div class="quick-grid">
                    <button class="quick-card" data-go="academic">
                        <span class="symbol">▤</span>
                        <strong>Akademik ↗</strong>
                    </button>

                    <button class="quick-card" data-go="schedule">
                        <span class="symbol">▦</span>
                        <strong>Jadwal Kuliah ↗</strong>
                    </button>

                    <button class="quick-card" data-go="tasks">
                        <span class="symbol">✓</span>
                        <strong>Manajemen Tugas ↗</strong>
                    </button>

                    <button class="quick-card" data-go="activities">
                        <span class="symbol">✧</span>
                        <strong>Kegiatan ↗</strong>
                    </button>
                </div>
            </div>

            <div>
                ${section("Today's Focus", "Satu langkah kecil untuk hari ini.")}

                <div class="focus-card">
                    <b>✦</b>
                    <span>
                        Tetap konsisten, karena setiap proses punya hasil.
                        Kamu pasti bisa!
                    </span>
                </div>
            </div>
        </div>
    `;
}

/* AKADEMIK */
function academic() {
    return `
        ${heading(
            "Academic record",
            "My Courses.",
            "Daftar mata kuliah yang sedang kamu pelajari."
        )}

        <select class="semester-select" id="semesterSelect">
            ${Array.from({length:8}, (_,i) => `
                <option value="${i+1}" ${semester === i+1 ? "selected" : ""}>
                    Semester ${i+1}
                </option>
            `).join("")}
        </select>

        ${section("Course Collection", subjects.length + " courses")}

        <div class="course-grid">
            ${subjects.map((s,i) => `
                <article class="course" style="background:${palette[i % palette.length]}">
                    <div class="course-num">0${i+1}</div>

                    <div>
                        <h3>${safe(s)}</h3>
                        <small>SEMESTER ${semester} · COURSE</small>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}

/* JADWAL KULIAH */
function schedulePage() {
    return `
        ${heading(
            "Weekly planner",
            "My Schedule.",
            "Atur waktumu dan jalani kuliah dengan teratur."
        )}

        <div class="schedule-banner">
            <span class="symbol">▦</span>
            <div>
                <div class="eyebrow">Academic week</div>
                <strong>Monday — Friday</strong>
            </div>
        </div>

        <div class="eyebrow" style="margin:0 0 16px">
            Class timeline
        </div>

        <div class="timeline">
            ${schedule.map((s,i) => `
                <div class="timeline-row">
                    <div class="time">
                        <strong>${s[0]}</strong>
                        <small>${s[1]}</small>
                    </div>

                    <div class="dot-line">
                        <span class="dot"></span>
                    </div>

                    <div class="class-card"
                         style="background:${i % 2 === 0 ? "var(--yellow)" : "var(--sage)"}">
                        <h3>${safe(s[2])}</h3>
                        <p>${s[1]} · Ruang ${s[3]}</p>
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

/* MANAJEMEN TUGAS */
function taskPage() {
    const done = tasks.filter(t => t.done).length;

    const percent = tasks.length
        ? Math.round(done / tasks.length * 100)
        : 0;

    return `
        ${heading(
            "Personal productivity",
            "Get Things Done.",
            "Selesaikan tugasmu satu per satu."
        )}

        <div class="progress-card">
            <div class="progress-head">
                <span>YOUR PROGRESS</span>
                <strong>${percent}%</strong>
            </div>

            <div class="progress-track">
                <div class="progress-fill" style="width:${percent}%"></div>
            </div>

            <div class="progress-caption">
                ${done} dari ${tasks.length} tugas telah diselesaikan.
            </div>
        </div>

        <div class="eyebrow" style="margin-bottom:14px">
            My checklist
        </div>

        <div class="task-list">
            ${tasks.length ? tasks.map((t,i) => `
                <div class="task ${t.done ? "done" : ""}">
                    <input
                        type="checkbox"
                        data-task="${i}"
                        ${t.done ? "checked" : ""}
                    >

                    <div class="task-info">
                        <strong>${safe(t.name)}</strong>
                        <small>${dateLabel(t.date)}</small>
                        <br>

                        <span class="task-status">
                            ${t.done ? "SELESAI" : "BELUM SELESAI"}
                        </span>
                    </div>

                    <button
                        class="delete"
                        data-delete-task="${i}"
                        aria-label="Hapus tugas"
                    >⌫</button>
                </div>
            `).join("") : `
                <div class="empty">
                    Belum ada tugas. Tekan tombol + untuk menambahkan.
                </div>
            `}
        </div>
    `;
}

/* PROFIL MAHASISWA */
function profilePage() {
    return `
        ${heading(
            "Student identity",
            "My Profile.",
            "Informasi identitas mahasiswa."
        )}

        <section class="profile-card">
            <div class="profile-top">
                <span>♧ STUDENT CARD</span>
                <span>✦ VERIFIED</span>
            </div>

            <div class="avatar">♙</div>

            <div class="profile-name">
                Chania Dwi Marsha Br Barus
            </div>

            <div class="profile-role">
                MAHASISWA INFORMATIKA
            </div>

            <div class="profile-university">
                UNIVERSITAS SATYA TERRA BHINNEKA
            </div>
        </section>

        <div class="info-list">
            <div class="info-row">
                <small>Nama</small>
                <strong>Chania Dwi Marsha Br Barus</strong>
            </div>

            <div class="info-row">
                <small>Program Studi</small>
                <strong>Informatika</strong>
            </div>

            <div class="info-row">
                <small>Universitas</small>
                <strong>Universitas Satya Terra Bhinneka</strong>
            </div>

            <div class="info-row">
                <small>Status</small>
                <strong>Mahasiswa Aktif</strong>
            </div>
        </div>
    `;
}

/* KEGIATAN MAHASISWA */
function activityPage() {
    return `
        ${heading(
            "Campus experience",
            "Beyond the Classroom.",
            "Temukan pengalaman baru di lingkungan kampus."
        )}

        <div class="activity-grid">
            ${activities.length ? activities.map((a,i) => `
                <article class="activity-card"
                    style="background:${palette[i % palette.length]}">

                    <div class="activity-top">
                        <span>EVENT / 0${i+1}</span>
                        <span>↗</span>
                    </div>

                    <div>
                        <h3>${safe(a)}</h3>
                        <p>Kegiatan mahasiswa · Kampus</p>
                    </div>

                    <div class="activity-actions">
                        <button data-delete-activity="${i}">
                            Hapus kegiatan
                        </button>
                    </div>
                </article>
            `).join("") : `
                <div class="empty">
                    Belum ada kegiatan. Tekan tombol + untuk menambahkan.
                </div>
            `}
        </div>
    `;
}

/* RENDER SEMUA HALAMAN */
function render() {
    el("semesterChip").textContent = "✦ Semester " + semester;

    const pages = {
        home,
        academic,
        schedule: schedulePage,
        tasks: taskPage,
        profile: profilePage,
        activities: activityPage
    };

    el("content").innerHTML = pages[page]();

    document.querySelectorAll(".nav-btn").forEach(b => {
        b.classList.toggle(
            "active",
            b.dataset.page === page ||
            (page === "home" && b.dataset.page === "home")
        );
    });

    document.querySelectorAll("[data-go]").forEach(b => {
        b.addEventListener("click", () => go(b.dataset.go));
    });

    const sem = el("semesterSelect");

    if (sem) {
        sem.addEventListener("change", e => {
            semester = Number(e.target.value);
            render();
        });
    }

    document.querySelectorAll("[data-task]").forEach(c => {
        c.addEventListener("change", e => {
            tasks[Number(e.target.dataset.task)].done = e.target.checked;
            render();
        });
    });

    document.querySelectorAll("[data-delete-task]").forEach(b => {
        b.addEventListener("click", () => {
            tasks.splice(Number(b.dataset.deleteTask), 1);
            render();
            toast("Tugas berhasil dihapus.");
        });
    });

    document.querySelectorAll("[data-delete-activity]").forEach(b => {
        b.addEventListener("click", () => {
            activities.splice(Number(b.dataset.deleteActivity), 1);
            render();
            toast("Kegiatan berhasil dihapus.");
        });
    });
}

/* MODAL TAMBAH DATA */
function openModal() {
    el("modalBg").classList.add("show");
    el("itemName").focus();
}

function closeModal() {
    el("modalBg").classList.remove("show");
    el("addForm").reset();
    toggleDate();
}

function toggleDate() {
    el("dateWrap").style.display =
        el("type").value === "task" ? "flex" : "none";
}

/* EVENT LISTENER */
el("menuButton").addEventListener("click", () => {
    el("menuPopup").classList.toggle("open");
});

document.addEventListener("click", e => {
    if (!e.target.closest(".menu-wrap")) {
        el("menuPopup").classList.remove("open");
    }
});

document.querySelectorAll(".nav-btn").forEach(b => {
    b.addEventListener("click", () => go(b.dataset.page));
});

el("fab").addEventListener("click", openModal);
el("cancel").addEventListener("click", closeModal);
el("type").addEventListener("change", toggleDate);

el("modalBg").addEventListener("click", e => {
    if (e.target === el("modalBg")) {
        closeModal();
    }
});

/* SIMPAN DATA BARU */
el("addForm").addEventListener("submit", e => {
    e.preventDefault();

    const name = el("itemName").value.trim();
    const type = el("type").value;
    const date = el("itemDate").value;

    if (!name) return;

    if (type === "task") {
        tasks.push({
            name,
            date: date || "Belum ditentukan",
            done: false
        });

        page = "tasks";
    }

    if (type === "subject") {
        subjects.push(name);
        page = "academic";
    }

    if (type === "activity") {
        activities.push(name);
        page = "activities";
    }

    closeModal();
    render();
    toast("Data berhasil ditambahkan!");
});

/* JALANKAN WEBSITE */
renderMenu();
render();
toggleDate();