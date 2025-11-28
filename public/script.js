
const map = L.map("map").setView([-30.0346, -51.2177], 13);


L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap",
}).addTo(map);

// área de risco esboço
const zonas = [
    {
        nome: "região perigosa",
        cor: "red",
        coords: [
            [-30.029, -51.23],
            [-30.027, -51.215],
            [-30.039, -51.21],
            [-30.04, -51.23]
        ]
    },
    {
        nome: "região controlada",
        cor: "yellow",
        coords: [
            [-30.04, -51.225],
            [-30.042, -51.215],
            [-30.053, -51.215],
            [-30.052, -51.225]
        ]
    },
    {
        nome: "região mais segura",
        cor: "green",
        coords: [
            [-30.02, -51.21],
            [-30.02, -51.195],
            [-30.035, -51.195],
            [-30.035, -51.21]
        ]
    }
];


zonas.forEach(z => {
    L.polygon(z.coords, {
        color: z.cor,
        fillColor: z.cor,
        fillOpacity: 0.4
    })
    .addTo(map)
    .bindPopup(`<b>${z.nome}</b><br>Zona: ${z.cor.toUpperCase()}`);
});


async function buscarEndereco(endereco) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(endereco + ", Porto Alegre")}`;

    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (dados.length === 0) return null;

    return {
        lat: dados[0].lat,
        lon: dados[0].lon
    };
}


document.getElementById("enviar").addEventListener("click", async () => {
    const descricao = document.getElementById("descricao").value;
    const local = document.getElementById("local").value;

    if (local.trim() === "") {
        alert("Digite o bairro ou rua!");
        return;
    }

    const pos = await buscarEndereco(local);

    if (!pos) {
        alert("Local não encontrado!");
        return;
    }

    map.setView([pos.lat, pos.lon], 16);

    L.marker([pos.lat, pos.lon])
        .addTo(map)
        .bindPopup(`<b>Denúncia registrada</b><br>${descricao}`)
        .openPopup();

    const logs = document.getElementById("logs");
    logs.innerHTML += `<p><b>Local:</b> ${local}<br><b>Denúncia:</b> ${descricao}</p><hr>`;

   
    document.getElementById("descricao").value = "";
    document.getElementById("local").value = "";
});