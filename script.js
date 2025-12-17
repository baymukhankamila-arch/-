function generateImage() {
    const prompt = document.getElementById('imgPrompt').value;
    const imageContainer = document.getElementById('generatedImage');

    if (!prompt) {
        imageContainer.innerHTML =
            '<p class="text-danger">Жануар атауын енгізіңіз (мысалы: арыстан, піл)</p>';
        return;
    }

    let imageUrl = '';
    let caption = prompt.toLowerCase();

    if (caption.includes("арыстан")) {
        imageUrl = "images/lion_cave.jpg";
    } else if (caption.includes("піл")) {
        imageUrl = "images/elephant_jungle.jpg";
    } else {
        imageUrl = "https://via.placeholder.com/600x400?text=Animal+Image";
    }

    imageContainer.innerHTML = `
        <div class="card p-3">
            <img src="${imageUrl}" class="img-fluid rounded">
            <p class="mt-2 text-muted">AI Generated Image: ${prompt}</p>
        </div>
    `;
}

    

// =======================================================
// 2. AI AGENT (Факт алу - Арыстан & Піл фактілері)
// =======================================================
const facts = [
    "🦁 Арыстан – мысықтар тұқымдасының ең үлкен жыртқыштарының бірі. Олар әлеуметтік топтарда (прайдтарда) өмір сүреді.",
    "🐘 Африкалық піл – құрлықтағы ең үлкен жануар. Оның құлақтары дене температурасын реттеуге көмектеседі.",
    "🦁 Арыстанның айбарының күші 114 децибелге жетеді, оны 8 шақырым қашықтықтан естуге болады.",
    "🐘 Пілдердің хоботында 40 000-ға жуық бұлшықет бар, бұл оны өте икемді және күшті етеді.",
    "🦁 Арыстанның аналығы (ұрғашысы) топтағы негізгі аңшы болып табылады.",
    "🐘 Пілдер өте жақсы еске сақтау қабілетімен танымал және эмоцияларды сезіне алады."
];

function showFact() {
    const factBox = document.getElementById('factBox');
    const randomIndex = Math.floor(Math.random() * facts.length);
    factBox.innerHTML = `<strong>Факт:</strong> ${facts[randomIndex]}`;
}


// =======================================================
// 3. DYNAMIC TABLE (Кесте - 4 жануарға арналған деректер)
// =======================================================

let animalData = [
    { id: 1, name: "Арыстан", species: "Сүтқоректі", diet: "Жыртқыш" },
    { id: 2, name: "Піл (Африкалық)", species: "Сүтқоректі", diet: "Шөпқоректі" },
    { id: 3, name: "Кит (Көгілдір)", species: "Сүтқоректі", diet: "Планктон" },
    { id: 4, name: "Жираф", species: "Сүтқоректі", diet: "Шөпқоректі" }
];

// Кестені бастапқы деректермен толтыру
function renderTable() {
    const tableBody = document.getElementById('animalTable');
    tableBody.innerHTML = '';
    animalData.forEach(animal => {
        const row = tableBody.insertRow();
        row.insertCell().textContent = animal.id;
        row.insertCell().textContent = animal.name;
        row.insertCell().textContent = animal.species;
        row.insertCell().textContent = animal.diet;
    });
}

// Жаңа жол қосу
function addRow() {
    const newId = animalData.length + 1;
    const newAnimal = { 
        id: newId, 
        name: `Жаңа жануар ${newId}`, 
        species: `Түрі ${newId}`, 
        diet: `Қоректенуі ${newId}` 
    };
    animalData.push(newAnimal);
    renderTable(); // Кестені жаңарту
}

// Бет жүктелгенде кестені көрсету
document.addEventListener('DOMContentLoaded', renderTable);


// =======================================================
// 4. CHATBOT (Қарапайым Чат-бот үлгісі)
// =======================================================
function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatBox = document.getElementById('chatBox');
    const userMessage = chatInput.value.trim();

    if (userMessage === "") return;

    // Қолданушының хабарламасын қосу
    chatBox.innerHTML += `<div class="text-end mb-2"><span class="badge bg-success p-2">Сіз: ${userMessage}</span></div>`;

    // AI жауабын генерациялау
    let botResponse = "Кешіріңіз, мен тек қарапайым сұрақтарға жауап бере аламын.";
    const lowerCaseMsg = userMessage.toLowerCase();

    if (lowerCaseMsg.includes("арыстан")) {
        botResponse = "Арыстан — мысықтар тұқымдасына жататын, 'жануарлар патшасы' атанған ірі жыртқыш.";
    } else if (lowerCaseMsg.includes("піл")) {
        botResponse = "Піл — құрлықтағы ең ірі сүтқоректі. Олар өте ақылды және ұзақ өмір сүреді.";
    } else if (lowerCaseMsg.includes("сәлем") || lowerCaseMsg.includes("қалайсың")) {
        botResponse = "Сәлеметсіз бе! Мен — Жануарлар әлемінің AI-агентімін. Қандай жануар туралы білгіңіз келеді?";
    }

    // AI хабарламасын қосу
    setTimeout(() => {
        chatBox.innerHTML += `<div class="text-start mb-2"><span class="badge bg-primary p-2">AI-Агент: ${botResponse}</span></div>`;
        chatBox.scrollTop = chatBox.scrollHeight; // Төменге жылжыту
    }, 500);

    chatInput.value = ''; // Кіріс өрісін тазалау
    chatBox.scrollTop = chatBox.scrollHeight;
}