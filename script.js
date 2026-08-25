

let cursor = 0;

// {url: '', "posicao": 0}
let ficha;
const params = new URLSearchParams(window.location.search);
const nivel = params.get("nivel");


function load() {
    document.getElementById("pesca").style = `background-image: url(/fases/${nivel}/img/pesca.jpg);`;
    ficha = fetch(`/fases/${nivel}/ficha.json`)
        .then(result => result.json())
        .then(data => {
            console.log(data);
            ficha = data.filter(item => item.url != "gray");
            ficha.sort(() => Math.random() - 0.5);
            while (!ehResolutivel(ficha)) ficha.sort(() => Math.random() - 0.5);
            ficha.push(data[data.length - 1]);

            /* Era usado para devolver o cursor à ultima posição depois de embaralhar
            ficha.forEach((item, index) => {
                 if (item.url == "gray" && index != ficha.length - 1) {
                     const gray = ficha[index];
                     ficha[index] = ficha[ficha.length - 1];
                     ficha[ficha.length - 1] = gray;
                 }
             });*/
            document.getElementById("puzzle").style = `grid-template-columns: repeat(${Math.sqrt(ficha.length)}, 1fr);`;
            renderQuadros(ficha);
        });
}


function embaralharLista(lista) {
    for (let i = 0; i < 100; i++) {

    }
}


// Veirifica se quebra cabeça é resolutivel com base na soma das inversões
function ehResolutivel(lista) {
    let inversoes = 0;

    const apenasPecas = lista.map(item => item.Posicao);

    for (let i = 0; i < apenasPecas.length; i++) {
        for (let j = i + 1; j < apenasPecas.length; j++) {
            if (apenasPecas[i] > apenasPecas[j]) inversoes += 1;
        }
    }
    return inversoes % 2 == 0;
}

function renderQuadros(ficha) {
    const section = document.getElementById("puzzle");
    section.innerHTML = ``;
    ficha.forEach((element, index) => {
        const div = document.createElement("div");
        div.style = ` ${element.url == "gray" ? `background-color: ${element.url}` : `background-image: url(${element.url})`}`;
        div.classList.add("place");
        div.accessKey = index;
        div.id = ficha.length - 1 - index;
        section.append(div);
    });
}

/// EVENTO DISPARADO AO CLICAR EM UMA TECLA
document.addEventListener("keydown", (event) => {
    const key = event.key;/// Tecla precionada
    //if (key !== "ArrowUp" || key !== "ArrowDown" || key !== "ArrowLeft" || key !=- "ArrowRight") return;
    const anterior = document.getElementById(cursor);
    if (key == 'ArrowUp' && cursor < (ficha.length - Math.sqrt(ficha.length))) cursor += Math.sqrt(ficha.length);
    else if (key == 'ArrowDown' && cursor >= (Math.sqrt(ficha.length))) cursor -= Math.sqrt(ficha.length);

    else if (key == 'ArrowLeft' && (cursor % (Math.sqrt(ficha.length)) != Math.sqrt(ficha.length) - 1) && cursor < ficha.length) cursor += 1;

    else if (key == 'ArrowRight' && cursor > 0 && cursor % Math.sqrt(ficha.length) != 0) cursor -= 1;
    //alert(cursor);
    const novo = document.getElementById(cursor);

    //alert(novo.id)
    //alert(ficha[novo.accessKey].url);
    trocarPosicoes(novo.accessKey, anterior.accessKey);
    renderQuadros(ficha);
    const accesKeyAux = novo.accessKey;
    novo.accessKey = anterior.accessKey;
    anterior.accessKey = accesKeyAux;
    console.log(ficha)
});

function trocarPosicoes(indice_um, indice_dois) {
    const item_um = ficha[indice_um];
    const item_dois = ficha[indice_dois];
    ficha[indice_dois] = item_um;
    ficha[indice_um] = item_dois;
    verificarJogo();
}

function verificarJogo() {
    let jogoCompleto = true;
    ficha.forEach((item, index) => {
        if (item.Posicao != index) {
            jogoCompleto = false;
            //alert(`index: ${index} posição: ${item.Posicao}`)
        }
    });
    if (jogoCompleto) {
        const confirmacao = confirm("Jogo finalizado! Recomeçar ?")
        if (confirmacao) load();
    }
}

load();