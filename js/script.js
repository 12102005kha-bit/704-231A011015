// --- BÀI 1: CAROUSEL LOGIC ---
let currentIndex = 0;
const slides = document.querySelectorAll(".carousel-slide img");
function showSlide(index) {
    const container = document.querySelector(".carousel-slide");
    if (!container) return;
    // Logic xử lý Index: Tránh ngoài giới hạn
    if (index >= slides.length) currentIndex = 0;
    else if (index < 0) currentIndex = slides.length - 1;
    else currentIndex = index;
    
    container.style.transform = `translateX(${-currentIndex * 100}%)`;
}
function nextSlide() { showSlide(currentIndex + 1); }
function prevSlide() { showSlide(currentIndex - 1); }
// Tự động chuyển sau 3 giây
if (slides.length > 0) setInterval(nextSlide, 3000);

// --- BÀI 2: TODO LIST LOGIC ---
let todos = JSON.parse(localStorage.getItem("todos")) || [];
function saveAndRender() {
    localStorage.setItem("todos", JSON.stringify(todos));
    const list = document.getElementById("todoList");
    if (!list) return;
    list.innerHTML = "";
    todos.forEach((task, index) => {
        const item = document.createElement("div");
        item.className = "todo-item";
        item.innerHTML = `
            <span>${task}</span>
            <button onclick="editTodo(${index})">Sửa</button>
            <button onclick="deleteTodo(${index})">Xóa</button>
        `;
        list.appendChild(item);
    });
}
function addTodo() {
    const input = document.getElementById("todoInput");
    if (input.value) { todos.push(input.value); input.value = ""; saveAndRender(); }
}
function deleteTodo(index) { todos.splice(index, 1); saveAndRender(); }
function editTodo(index) {
    const newVal = prompt("Chỉnh sửa công việc:", todos[index]);
    if (newVal) { todos[index] = newVal; saveAndRender(); }
}

// --- BÀI 3: GUESS NUMBER LOGIC ---
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
function checkGuess() {
    const guess = Number(document.getElementById("guessInput").value);
    const msg = document.getElementById("message");
    const fw = document.getElementById("fireworks");
    attempts++;
    
    if (guess === randomNumber) {
        msg.innerText = `Chính xác! Bạn đoán đúng sau ${attempts} lần.`;
        fw.style.display = "block";
    } else if (guess > randomNumber) {
        msg.innerText = "Quá cao! Thử lại nào.";
    } else {
        msg.innerText = "Quá thấp! Thử lại nào.";
    }
}
// Khởi tạo render Todo khi load trang
document.addEventListener("DOMContentLoaded", saveAndRender);