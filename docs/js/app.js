const materials = [
    {
        id: 1,
        title: "Perubahan pada Tubuh Laki-Laki",
        description: "Materi tentang perubahan yang umumnya terjadi pada tubuh laki-laki saat pubertas, seperti tumbuh kumis, janggut, jakun mulai muncul, dan mimpi basah.",
        concepts: [
            {
                id: 1,
                title: "Tumbuh kumis",
                description: "Pada sebagian remaja laki-laki, kumis dapat mulai tumbuh di area atas bibir saat masa pubertas.",
                gestures: ["tumbuh", "kumis"]
            },
            {
                id: 2,
                title: "Tumbuh janggut",
                description: "Janggut dapat mulai tumbuh di area dagu atau sekitar wajah sebagai salah satu perubahan tubuh saat pubertas.",
                gestures: ["tumbuh", "janggut"]
            },
            {
                id: 3,
                title: "Jakun mulai muncul",
                description: "Jakun dapat terlihat lebih jelas pada sebagian remaja laki-laki ketika mengalami masa pubertas.",
                gestures: ["jakun", "muncul_timbul"]
            },
            {
                id: 4,
                title: "Mimpi basah",
                description: "Mimpi basah adalah salah satu tanda pubertas yang dapat terjadi pada remaja laki-laki.",
                gestures: ["mimpi_basah"]
            }
        ]
    },
    {
        id: 2,
        title: "Perubahan pada Tubuh Perempuan",
        description: "Materi tentang perubahan yang umumnya terjadi pada tubuh perempuan saat pubertas, seperti menstruasi, payudara membesar, pinggul melebar, dan keputihan.",
        concepts: [
            {
                id: 5,
                title: "Menstruasi atau haid",
                description: "Menstruasi atau haid adalah keluarnya darah dari vagina yang terjadi secara berkala pada remaja perempuan.",
                gestures: ["menstruasi_haid"]
            },
            {
                id: 6,
                title: "Payudara membesar",
                description: "Payudara dapat mulai membesar sebagai salah satu perubahan tubuh pada remaja perempuan saat pubertas.",
                gestures: ["payudara", "membesar"]
            },
            {
                id: 7,
                title: "Pinggul melebar",
                description: "Pinggul dapat menjadi lebih lebar sebagai bagian dari perubahan bentuk tubuh pada masa pubertas.",
                gestures: ["pinggul", "melebar"]
            },
            {
                id: 8,
                title: "Keputihan",
                description: "Keputihan dapat terjadi pada remaja perempuan dan perlu dipahami dengan edukasi kebersihan tubuh.",
                gestures: ["keputihan"]
            }
        ]
    },
    {
        id: 3,
        title: "Perubahan yang Dapat Terjadi pada Keduanya",
        description: "Materi tentang perubahan pubertas yang dapat terjadi pada laki-laki maupun perempuan, seperti tumbuh bulu ketiak, jerawat, dan tubuh lebih berkeringat.",
        concepts: [
            {
                id: 9,
                title: "Tumbuh bulu ketiak",
                description: "Saat pubertas, remaja laki-laki maupun perempuan dapat mulai mengalami pertumbuhan bulu ketiak.",
                gestures: ["tumbuh", "bulu_ketiak"]
            },
            {
                id: 10,
                title: "Jerawat",
                description: "Jerawat dapat muncul saat pubertas karena perubahan hormon dan kondisi kulit.",
                gestures: ["jerawat"]
            },
            {
                id: 11,
                title: "Tubuh lebih berkeringat",
                description: "Saat pubertas, tubuh dapat lebih mudah berkeringat karena perubahan hormon dan aktivitas kelenjar keringat.",
                gestures: ["berkeringat"]
            }
        ]
    }
];

function setTeacherLogin(name) {
    localStorage.setItem("teacherName", name || "Teacher/Admin User");
    window.location.href = "teacher-dashboard.html";
}

function logoutTeacher() {
    localStorage.clear();
    window.location.href = "index.html";
}

function startStudentSession(sessionLabel, className, studentName) {
    localStorage.setItem("studentMode", "true");
    localStorage.setItem("sessionLabel", sessionLabel || "Sesi Pubertas Kelas 7A");
    localStorage.setItem("className", className || "Kelas 7A");
    localStorage.setItem("studentName", studentName || "Student A");
    window.location.href = "student-dashboard.html";
}

function endStudentSession() {
    localStorage.removeItem("studentMode");
    localStorage.removeItem("sessionLabel");
    localStorage.removeItem("className");
    localStorage.removeItem("studentName");
    window.location.href = "teacher-dashboard.html";
}

function isTeacherLoggedIn() {
    return !!localStorage.getItem("teacherName");
}

function isStudentMode() {
    return localStorage.getItem("studentMode") === "true";
}

function getTeacherName() {
    return localStorage.getItem("teacherName") || "Teacher/Admin User";
}

function getSessionLabel() {
    return localStorage.getItem("sessionLabel") || "Sesi Pubertas Kelas 7A";
}

function getClassName() {
    return localStorage.getItem("className") || "Kelas 7A";
}

function getStudentName() {
    return localStorage.getItem("studentName") || "Student A";
}

function renderNavbar() {
    const navbar = document.getElementById("navbar");

    if (!navbar) {
        return;
    }

    if (isStudentMode()) {
        navbar.innerHTML = `
            <nav class="navbar">
                <a href="index.html" class="logo">BISINDO Learning</a>
                <div class="nav-links">
                    <a href="index.html">Beranda</a>
                    <a href="student-dashboard.html">Student Dashboard</a>
                    <a href="materials.html">Materi</a>
                    <a href="practice.html">Latihan</a>
                    <span class="user-badge">Session: ${getStudentName()}</span>
                    <a href="#" class="logout-link" onclick="endStudentSession()">End Session</a>
                </div>
            </nav>
        `;
        return;
    }

    if (isTeacherLoggedIn()) {
        navbar.innerHTML = `
            <nav class="navbar">
                <a href="index.html" class="logo">BISINDO Learning</a>
                <div class="nav-links">
                    <a href="index.html">Beranda</a>
                    <a href="teacher-dashboard.html">Dashboard</a>
                    <a href="start-session.html">Start Student Session</a>
                    <a href="materials.html">Materi</a>
                    <a href="practice.html">Latihan</a>
                    <a href="teacher-content.html">Kelola Konten</a>
                    <a href="learning-log.html">Log Belajar</a>
                    <span class="user-badge">${getTeacherName()}</span>
                    <a href="#" class="logout-link" onclick="logoutTeacher()">Logout</a>
                </div>
            </nav>
        `;
        return;
    }

    navbar.innerHTML = `
        <nav class="navbar">
            <a href="index.html" class="logo">BISINDO Learning</a>
            <div class="nav-links">
                <a href="index.html">Beranda</a>
                <a href="login.html" class="login-link">Teacher/Admin Login</a>
            </div>
        </nav>
    `;
}

function requireTeacher() {
    if (!isTeacherLoggedIn()) {
        window.location.href = "login.html";
    }
}

function requireStudentSession() {
    if (!isTeacherLoggedIn()) {
        window.location.href = "login.html";
        return;
    }

    if (!isStudentMode()) {
        window.location.href = "start-session.html";
    }
}

function formatGesture(label) {
    return label.replaceAll("_", " ");
}

function findMaterial(materialId) {
    return materials.find(item => Number(item.id) === Number(materialId)) || materials[0];
}

function findConcept(conceptId) {
    for (const material of materials) {
        const concept = material.concepts.find(item => Number(item.id) === Number(conceptId));

        if (concept) {
            return {
                material,
                concept
            };
        }
    }

    return {
        material: materials[0],
        concept: materials[0].concepts[0]
    };
}

function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

document.addEventListener("DOMContentLoaded", function () {
    renderNavbar();
});