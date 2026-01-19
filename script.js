/* ===== Animated Header Text ===== */

document.querySelectorAll('.codedText').forEach(text => {
    const original = text.innerHTML.split('');
    let scrambled = original.map(() => randChar());

    text.onpointerover = () => {
        let step = 0;
        const tl = gsap.timeline();

        tl.fromTo(text, { innerHTML: scrambled.join('') }, {
            duration: original.length / 20,
            ease: 'power4.in',
            onUpdate: () => {
                const p = Math.floor(tl.progress() * original.length);
                if (p !== step) {
                    step = p;
                    scrambled = scrambled.map(() => randChar());
                    text.innerHTML =
                        original.slice(0, step).join('') +
                        scrambled.slice(step).join('');
                }
            }
        });
    };
});

function randChar() {
    const chars = "abcdefghijklmnopqrstuvwxyz1234567890!@#$^&*()_+-=[]{}";
    const c = chars[Math.floor(Math.random() * chars.length)];
    return Math.random() > 0.5 ? c.toUpperCase() : c;
}

/* ===== Clock ===== */

function updateClock() {
    document.getElementById("clock").textContent =
        new Date().toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

/* ===== Weather Widget ===== */

async function loadWeather() {
    const box = document.getElementById("weatherContent");

    try {
        const res = await fetch("https://wttr.in/?format=j1");
        const data = await res.json();

        const current = data.current_condition[0];
        box.innerHTML = `
            <div class="weather-temp">${current.temp_C}°C</div>
            <div class="weather-desc">${current.weatherDesc[0].value}</div>
            <div>Feels like ${current.FeelsLikeC}°C</div>
        `;
    } catch {
        box.textContent = "Weather unavailable";
    }
}

loadWeather();
setInterval(loadWeather, 1800000);

/* ===== Persistent To-Do ===== */

const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    list.innerHTML = "";
    todos.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task;
        li.onclick = () => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        };
        list.appendChild(li);
    });
}

input.addEventListener("keydown", e => {
    if (e.key === "Enter" && input.value.trim()) {
        todos.push(input.value.trim());
        input.value = "";
        saveTodos();
        renderTodos();
    }
});

renderTodos();
