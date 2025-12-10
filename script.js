document.addEventListener("DOMContentLoaded", () => {
    const startBtn = document.querySelector(".start-btn");
    const loginBtn = document.querySelector(".login-btn");

    if (startBtn) startBtn.addEventListener("click", openTopicsMenu);
    if (loginBtn) loginBtn.addEventListener("click", openLoginForm);
});

let currentScreen = "home";
let lastTopic = null;
let lastTopicName = null;

const topics = [
    { name: "Додавання", id: "add" },
    { name: "Віднімання", id: "sub" },
    { name: "Множення", id: "mul" },
    { name: "Ділення", id: "div" },
    { name: "Логіка", id: "logic" },
    { name: "Дроби", id: "fractions" }
];

function goBack() {
    if (currentScreen === "topics") location.reload();
    if (currentScreen === "levels") openTopicsMenu();
    if (currentScreen === "tasks") openLevels(lastTopic, lastTopicName);
    if (currentScreen === "login") location.reload();
    if (currentScreen === "end") openLevels(lastTopic, lastTopicName);
}

function openTopicsMenu() {
    currentScreen = "topics";
    document.body.innerHTML = `
        <header><h1 class="logo">Гійче <span>Math</span></h1></header>

        <button class="back-btn" onclick="goBack()">⬅ Назад</button>

        <main class="topics-menu">
            <h2>📚 Обери тему</h2>
            <div class="topics-grid">
                ${topics.map(t => {
        const preview = tasks[t.id].slice(0, 3);
        return `
                        <div class="topic-card" onclick="openLevels('${t.id}', '${t.name}')">
                            <h3>${t.name}</h3>
                            <p>30 завдань</p>
                            <div class="topic-preview">
                                ${preview.map(p => `<span>${p.q}</span>`).join("")}
                            </div>
                        </div>
                    `;
    }).join("")}
            </div>
        </main>
    `;
}

function openLevels(topicId, topicName) {
    currentScreen = "levels";
    lastTopic = topicId;
    lastTopicName = topicName;

    let html = `
        <header><h1 class="logo">Гійче <span>Math</span></h1></header>

        <button class="back-btn" onclick="goBack()">⬅ Назад</button>

        <main class="levels-menu">
            <h2>${topicName}: обери рівень</h2>
            <div class="levels-grid">
    `;

    for (let i = 1; i <= 6; i++) {
        html += `
            <div class="level-card" onclick="startLevel('${topicId}', ${i})">
                <h3>Рівень ${i}</h3>
                <p>5 завдань</p>
            </div>
        `;
    }

    html += "</div></main>";
    document.body.innerHTML = html;
}

const tasks = {
    add: Array.from({length: 30}, () => {
        const a = Math.floor(Math.random() * 20) + 1;
        const b = Math.floor(Math.random() * 20) + 1;
        return { q: `${a} + ${b}`, a: a + b };
    }),

    sub: Array.from({length: 30}, () => {
        const a = Math.floor(Math.random() * 40) + 10;
        const b = Math.floor(Math.random() * 20) + 1;
        return { q: `${a} - ${b}`, a: a - b };
    }),

    mul: Array.from({length: 30}, () => {
        const a = Math.floor(Math.random() * 12) + 2;
        const b = Math.floor(Math.random() * 12) + 2;
        return { q: `${a} × ${b}`, a: a * b };
    }),

    div: Array.from({length: 30}, () => {
        const b = Math.floor(Math.random() * 10) + 2;
        const r = Math.floor(Math.random() * 15) + 2;
        return { q: `${r * b} ÷ ${b}`, a: r };
    }),

    logic: [
        { q: "Що більше: 9 чи 7?", a: 9 },
        { q: "Скільки кутів має квадрат?", a: 4 },
        { q: "2+2*2 = ?", a: 6 },
        ...Array.from({length: 27}, (_, i) => ({
            q: `Число ${i + 3} парне? (1=так,0=ні)`,
            a: ((i + 3) % 2 === 0) ? 1 : 0
        }))
    ],

    fractions: Array.from({length: 30}, () => {
        let a = Math.floor(Math.random() * 8) + 1;
        let b = Math.floor(Math.random() * 8) + 1;
        return { q: `${a}/${b} + ${a}/${b}`, a: (a/b + a/b).toFixed(2) };
    })
};

function startLevel(topicId, levelNumber) {
    currentScreen = "tasks";
    const startIndex = (levelNumber - 1) * 5;
    const selected = tasks[topicId].slice(startIndex, startIndex + 5);
    runExercise(selected, 0, topicId, levelNumber);
}

function runExercise(selected, index, topicId, levelNumber) {
    if (index >= selected.length) {
        return showCompletion(topicId, levelNumber);
    }

    const task = selected[index];

    document.body.innerHTML = `
        <header><h1 class="logo">Гійче <span>Math</span></h1></header>

        <button class="back-btn" onclick="goBack()">⬅ Назад</button>

        <main class="lesson">
            <h2>${task.q} = ?</h2>
            <input id="answer" type="text" placeholder="Ваша відповідь">
            <button onclick="checkTask(${task.a}, ${index}, '${topicId}', ${levelNumber})">Відповісти</button>
        </main>
    `;
}

function checkTask(correct, index, topicId, levelNumber) {
    const value = document.getElementById("answer").value.trim();
    if (value == correct) {
        const selected = tasks[topicId].slice((levelNumber - 1) * 5, levelNumber * 5);
        runExercise(selected, index + 1, topicId, levelNumber);
    } else {
        alert("❌ Неправильно!");
    }
}

function showCompletion(topicId, levelNumber) {
    currentScreen = "end";

    document.body.innerHTML = `
        <header><h1 class="logo">Гійче <span>Math</span></h1></header>

        <button class="back-btn" onclick="goBack()">⬅ Назад</button>

        <main class="lesson">
            <h2>🎉 Рівень ${levelNumber} пройдено!</h2>
            <button onclick="openLevels('${topicId}', lastTopicName)">До рівнів</button>
        </main>
    `;
}

function openLoginForm() {
    currentScreen = "login";

    document.body.innerHTML = `
        <header><h1 class="logo">Гійче <span>Math</span></h1></header>

        <button class="back-btn" onclick="goBack()">⬅ Назад</button>

        <main class="lesson">
            <h2>🔐 Увійти</h2>
            <input id="email" type="text" placeholder="Email">
            <input id="pass" type="password" placeholder="Пароль">
            <button onclick="login()">Увійти</button>
        </main>
    `;
}

async function login()
{
    console.log("LOGIN FUNCTION CALLED");

    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("pass").value.trim();

    if (!email || !pass) {
        alert("⚠️ Введіть email та пароль");
        return;
    }

    try {
        const res = await fetch("http://127.0.0.1:5000/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, pass })
        });




        const data = await res.json();

        if (!res.ok) {
            alert("❌ " + data.message);
            return;
        }

        localStorage.setItem("token", data.token);

        openTopicsMenu();

    } catch (err) {
        console.error(err);
        alert("⚠️ Помилка підключення до сервера");
    }
}



