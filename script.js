// Inicializar dados do localStorage
let data = [];
let currentView = localStorage.getItem("ramais_view") || "table";
let currentTheme = localStorage.getItem("ramais_theme") || "light";

function initializeData() {
    try {
        const stored = localStorage.getItem("ramais_v3_premium");
        data = stored ? JSON.parse(stored) : [];
        console.log("Dados carregados do localStorage:", data);
    } catch (e) {
        console.error("Erro ao carregar dados:", e);
        data = [];
    }
}

// Chamar inicialização quando o script carregar
initializeData();

// Lista de GIFs para divertir o usuário
const funGifs = [
    {url: "download (1).gif", text: "Organizando tudo..."},
    {url: "download (2).gif", text: "Buscando ramal..."},
    {url: "download (3).gif", text: "Atendendo chamadas..."},
    {url: "download (4).gif", text: "Pausa para o café!"},
    {url: "download (5).gif", text: "iniciar"},
    {url: "download (6).gif", text: "Deixe o local limpo"},
    {url: "download (7).gif", text: "Se anima aew!"},
    {url: "download (8).gif", text: "Hora de trabalhar!"},
    {url: "Cant Sleep Sticker - Cant Sleep - Discover & Share GIFs.gif", text: "Pausa para o café!"},
    {url: "download.gif", text: "Olha quem esta aqui!"} 
];

function rotateGifs() {
    const gifEl = document.getElementById("animatedGif");
    const capEl = document.getElementById("gifCaption");
    if (!gifEl || !capEl) return;
    
    const random = funGifs[Math.floor(Math.random() * funGifs.length)];
    gifEl.src = random.url;
    capEl.innerText = random.text;
}

// Iniciar rotação de GIFs
setInterval(rotateGifs, 10000);

function render() {
    console.log("Renderizando com", data.length, "itens em modo", currentView);
    
    const tbody = document.getElementById("ramais");
    const cardsContainer = document.getElementById("ramaisCards");
    const tableEl = document.getElementById("ramaisTable");
    
    if (!tbody || !cardsContainer || !tableEl) return;
    
    tbody.innerHTML = "";
    cardsContainer.innerHTML = "";
    
    if (currentView === "table") {
        tableEl.style.display = "table";
        cardsContainer.style.display = "none";
        
        data.forEach((r, i) => {
            const tr = document.createElement("tr");
            tr.style.animation = "fadeIn 0.3s forwards";
            tr.innerHTML = `
                <td><strong>${r.nome}</strong></td>
                <td style="text-align:center">${r.setor}</td>
                <td style="text-align:center"><span class="badge-ramal" style="background:#dbeafe; color:#1e40af; padding:6px 12px; border-radius:10px; font-weight:800">${r.ramal}</span></td>
                <td style="text-align:center; color:var(--text-light)">${r.telefone || '-'}</td>
                <td style="text-align:right">
                    <button onclick="editRamal(${i})" class="btn-icon">✏️</button>
                    <button onclick="removeRamal(${i})" class="btn-icon">🗑️</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } else {
        tableEl.style.display = "none";
        cardsContainer.style.display = "grid";
        
        data.forEach((r, i) => {
            const card = document.createElement("div");
            card.className = "ramal-card";
            card.style.animation = "fadeIn 0.3s forwards";
            card.innerHTML = `
                <div class="card-header">
                    <h3 class="card-name">${r.nome}</h3>
                </div>
                <span class="card-setor">${r.setor}</span>
                <div class="card-info">
                    <div class="card-info-item">
                        <i class="fas fa-phone-alt"></i>
                        <span>Ramal: <strong>${r.ramal}</strong></span>
                    </div>
                    <div class="card-info-item">
                        <i class="fas fa-mobile-alt"></i>
                        <span>Telefone: ${r.telefone || '-'}</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button onclick="editRamal(${i})" class="btn-icon" title="Editar">✏️</button>
                    <button onclick="removeRamal(${i})" class="btn-icon" title="Excluir">🗑️</button>
                </div>
            `;
            cardsContainer.appendChild(card);
        });
    }
    
    const totalCountEl = document.getElementById("totalCount");
    if (totalCountEl) {
        totalCountEl.innerText = data.length;
    }
    
    // Aplicar tema e visualização salvos
    applyTheme();
    updateViewIcons();
    
    // Salvar no localStorage
    try {
        localStorage.setItem("ramais_v3_premium", JSON.stringify(data));
    } catch (e) {
        console.error("Erro ao salvar no localStorage:", e);
    }
}

function toggleTheme() {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    localStorage.setItem("ramais_theme", currentTheme);
    applyTheme();
}

function applyTheme() {
    document.documentElement.setAttribute("data-theme", currentTheme);
    const themeIcon = document.getElementById("themeIcon");
    if (themeIcon) {
        themeIcon.className = currentTheme === "light" ? "fas fa-moon" : "fas fa-sun";
    }
}

function toggleView() {
    currentView = currentView === "table" ? "cards" : "table";
    localStorage.setItem("ramais_view", currentView);
    render();
}

function updateViewIcons() {
    const viewIcon = document.getElementById("viewIcon");
    if (viewIcon) {
        viewIcon.className = currentView === "table" ? "fas fa-th-large" : "fas fa-list";
    }
}

// FUNÇÃO EXPORTAR CSV (BACKUP)
function exportCSV() {
    if (data.length === 0) {
        alert("Não há dados para exportar!");
        return;
    }
    
    let csvContent = "data:text/csv;charset=utf-8,SETOR,COLABORADORES,RAMAL,TELEFONE\n";
    data.forEach(r => {
        csvContent += `${r.setor},${r.nome},${r.ramal},${r.telefone}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Backup_Ramais_CAMED.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Backup baixado com sucesso!");
}

// CRUD
function openModal() {
    console.log("Abrindo modal para novo ramal");
    document.getElementById("editIndex").value = "-1";
    document.getElementById("modalTitle").innerText = "Novo Ramal";
    clearInputs();
    document.getElementById("modal").style.display = "flex";
}

function editRamal(index) {
    console.log("Editando ramal no índice:", index);
    const item = data[index];
    if (!item) {
        alert("Ramal não encontrado!");
        return;
    }
    
    document.getElementById("editIndex").value = index;
    document.getElementById("modalTitle").innerText = "Editar Registro";
    document.getElementById("inputNome").value = item.nome || "";
    document.getElementById("inputSetor").value = item.setor || "";
    document.getElementById("inputRamal").value = item.ramal || "";
    document.getElementById("inputTelefone").value = item.telefone || "";
    document.getElementById("modal").style.display = "flex";
}

function saveRamal() {
    console.log("=== INICIANDO SALVAMENTO ===");
    
    const indexInput = document.getElementById("editIndex");
    const index = parseInt(indexInput.value);
    
    const nomeInput = document.getElementById("inputNome");
    const setorInput = document.getElementById("inputSetor");
    const ramalInput = document.getElementById("inputRamal");
    const telefoneInput = document.getElementById("inputTelefone");
    
    const nome = nomeInput ? nomeInput.value.trim() : "";
    const setor = setorInput ? setorInput.value.trim() : "";
    const ramal = ramalInput ? ramalInput.value.trim() : "";
    const telefone = telefoneInput ? telefoneInput.value.trim() : "";

    console.log("Dados capturados:", { index, nome, setor, ramal, telefone });

    // Validação dos campos obrigatórios
    if (!nome || !setor || !ramal) {
        alert("Por favor, preencha todos os campos obrigatórios: Nome, Setor e Ramal!");
        console.log("Validação falhou - campos vazios");
        return;
    }

    const item = {
        nome: nome,
        setor: setor,
        ramal: ramal,
        telefone: telefone
    };

    try {
        if (index === -1) {
            data.push(item);
            console.log("Novo item adicionado. Total agora:", data.length);
        } else {
            data[index] = item;
            console.log("Item editado no índice:", index);
        }

        console.log("Dados após modificação:", data);
        render();
        closeModal();
        showToast("Salvo com sucesso!");
        console.log("=== SALVAMENTO CONCLUÍDO COM SUCESSO ===");
    } catch (error) {
        console.error("Erro ao salvar ramal:", error);
        alert("Erro ao salvar os dados. Por favor, tente novamente.");
    }
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
    console.log("Modal fechado");
}

function removeRamal(i) {
    if (confirm("Excluir este ramal?")) {
        data.splice(i, 1);
        render();
        console.log("Ramal removido. Total agora:", data.length);
    }
}

function clearList() {
    if (prompt("Se quizer apagar tudo digite (EXCLUIR):") === "EXCLUIR") {
        data = [];
        render();
        console.log("Todos os dados foram apagados");
    }
}

// Busca
const searchInput = document.getElementById("search");
if (searchInput) {
    searchInput.addEventListener("input", e => {
        const v = e.target.value.toLowerCase();
        if (currentView === "table") {
            document.querySelectorAll("tbody tr").forEach(tr => {
                tr.style.display = tr.innerText.toLowerCase().includes(v) ? "" : "none";
            });
        } else {
            document.querySelectorAll(".ramal-card").forEach(card => {
                card.style.display = card.innerText.toLowerCase().includes(v) ? "" : "none";
            });
        }
    });
}

// Importação de CSV
const csvInput = document.getElementById("csvInput");
if (csvInput) {
    csvInput.addEventListener("change", function(e) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const lines = event.target.result.split("\n").slice(1);
            lines.forEach(l => {
                const c = l.split(",");
                if(c.length >= 3 && c[0].trim()) {
                    data.push({ 
                        setor: c[0].trim(), 
                        nome: c[1].trim(), 
                        ramal: c[2].trim(), 
                        telefone: c[3] ? c[3].trim() : "" 
                    });
                }
            });
            render();
            showToast("Dados importados com sucesso!");
        };
        reader.readAsText(e.target.files[0], "UTF-8");
    });
}

function showToast(m) {
    const t = document.getElementById("toast");
    if (!t) return;
    
    t.innerText = m;
    t.style.display = "block";
    setTimeout(() => t.style.display = "none", 3000);
}

function clearInputs() {
    const inputs = document.querySelectorAll(".modal-body input");
    inputs.forEach(i => {
        if (i.id !== "editIndex") {
            i.value = "";
        }
    });
    console.log("Inputs limpos");
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
        console.log("DOM carregado, renderizando...");
        render();
    });
} else {
    console.log("DOM já carregado, renderizando...");
    render();
}
