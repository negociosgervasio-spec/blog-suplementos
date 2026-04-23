const products = [
    {
        id: "prod-whey",
        name: "Whey Protein",
        image:
            "https://http2.mlstatic.com/D_NQ_NP_2X_945730-MLA98801101691_112025-F.webp", // substitua se quiser
        affiliate: "https://meli.la/2ur4ZuC", // substitua se quiser
        use: "recuperação e ganho muscular",
        dose: "20–40 g por porção",
        description:
            "Proteína do soro do leite indicada para complementar a ingestão proteica diária e apoiar a recuperação pós‑treino. Versões isoladas reduzem lactose; compare preço por grama de proteína.",
    },
    {
        id: "prod-creatina",
        name: "Creatina Monohidratada",
        image:
            "https://http2.mlstatic.com/D_NQ_NP_2X_640712-MLA107002677903_022026-F.webp", // substitua se quiser
        affiliate: "https://meli.la/2HbziKW", // substitua se quiser
        use: "força e potência",
        dose: "3–5 g/dia",
        description:
            "Suplemento com ampla evidência para aumento de força e desempenho em exercícios de alta intensidade. Prefira monohidrato puro; mantenha hidratação adequada.",
    },
    {
        id: "prod-omega3",
        name: "Ômega‑3 (EPA/DHA)",
        image:
            "https://http2.mlstatic.com/D_NQ_NP_2X_654579-MLA100046826835_122025-F.webp", // insira imagem
        affiliate: "https://meli.la/2mmw1rX", // insira link de afiliado
        use: "saúde cardiovascular e função cerebral",
        dose: "500–1000 mg EPA+DHA/dia (varia conforme produto)",
        description:
            "Ácidos graxos essenciais com ação anti‑inflamatória e suporte cardiovascular. Verifique concentração declarada e selos de pureza para minimizar contaminantes.",
    },
    {
        id: "prod-multivitamin",
        name: "Multivitamínico diário",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_825886-MLA99598899464_122025-F.webp",
        affiliate: "https://meli.la/2VTJiYE",
        use: "complemento de micronutrientes",
        dose: "conforme rótulo (uso diário)",
        description:
            "Formulações que reúnem vitaminas e minerais para preencher lacunas da dieta. Não substituem alimentos; atenção a doses de vitaminas lipossolúveis.",
    },
    {
        id: "prod-pretreino",
        name: "Pré‑treino energizante",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_622301-MLA99985090447_112025-F.webp",
        affiliate: "https://meli.la/28xPUP9",
        use: "energia e foco para treinos",
        dose: "1 dose antes do treino (conforme rótulo)",
        description:
            "Misturas que combinam estimulantes, aminoácidos e compostos para aumentar intensidade do treino. Evite uso próximo ao horário de dormir e se houver sensibilidade a estimulantes.",
    },
    {
        id: "prod-bcaa",
        name: "BCAA / Aminoácidos de cadeia ramificada",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_632868-MLA100113049451_122025-F.webp",
        affiliate: "https://meli.la/2mbsL1s",
        use: "recuperação e síntese proteica",
        dose: "5–10 g durante/apos treino",
        description:
            "Aminoácidos leucina, isoleucina e valina; podem ajudar na recuperação quando a ingestão proteica é insuficiente. Com dieta rica em proteína, benefício isolado é limitado.",
    },
    {
        id: "prod-colageno",
        name: "Colágeno hidrolisado",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_817579-MLA100070605017_122025-F.webp",
        affiliate: "https://meli.la/1KZwdHe",
        use: "suporte a pele, unhas e articulações",
        dose: "5–10 g/dia",
        description:
            "Peptídeos de colágeno que podem contribuir para saúde da pele e articulações; combinar com vitamina C pode favorecer síntese de colágeno.",
    },
    {
        id: "prod-glutamina",
        name: "Glutamina",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_751338-MLA99524535878_122025-F.webp",
        affiliate: "https://meli.la/2NC4fjd",
        use: "recuperação e suporte imunológico",
        dose: "5–10 g/dia",
        description:
            "Aminoácido usado para recuperação e suporte em estados catabólicos; evidência limitada para melhora de desempenho em atletas saudáveis.",
    },
    {
        id: "prod-vitaminaD",
        name: "Vitamina D",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_751140-MLA99859279719_112025-F.webp",
        affiliate: "https://meli.la/1E71vPq",
        use: "saúde óssea e imunidade",
        dose: "1000–4000 UI/dia (ajustar por exame)",
        description:
            "Deficiência é comum; recomenda‑se dosagem antes de suplementar. Dose ideal depende de níveis séricos e orientação profissional.",
    },
    {
        id: "prod-termogenico",
        name: "Termogênicos / Auxílio à perda de gordura",
        image: "https://http2.mlstatic.com/D_NQ_NP_2X_630945-MLA99597056064_122025-F.webp",
        affiliate: "https://meli.la/1zFetC1",
        use: "apoio ao gasto energético",
        dose: "conforme rótulo (usar com cautela)",
        description:
            "Produtos que podem aumentar leve gasto calórico e energia; frequentemente contêm estimulantes. Podem causar taquicardia, insônia e aumento da pressão arterial em pessoas sensíveis.",
    },
];


function createProductArticle(prod) {
    const article = document.createElement("article");
    article.className = "product";
    article.id = prod.id || "";

    // imagem (se houver)
    const img = document.createElement("img");
    img.src =
        prod.image ||
        "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23f3f4f6%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%2373747a%22 font-size=%2210%22%3EImagem%20aqui%3C/text%3E%3C/svg%3E";
    img.alt = prod.name || "produto";
    article.appendChild(img);

    // meta
    const meta = document.createElement("div");
    meta.className = "meta";

    // título (link se houver affiliate)
    if (prod.affiliate) {
        const a = document.createElement("a");
        a.href = prod.affiliate;
        a.target = "_blank";
        a.rel = "noopener noreferrer nofollow";
        a.className = "title";
        a.textContent = prod.name;
        meta.appendChild(a);
    } else {
        const h3 = document.createElement("h3");
        h3.textContent = prod.name;
        meta.appendChild(h3);
    }

    // badges
    const badges = document.createElement("div");
    badges.className = "badges";
    const b1 = document.createElement("span");
    b1.className = "badge";
    b1.textContent = "Uso: " + prod.use;
    badges.appendChild(b1);
    const b2 = document.createElement("span");
    b2.className = "badge";
    b2.textContent = "Dose típica: " + prod.dose;
    badges.appendChild(b2);
    meta.appendChild(badges);

    // descrição
    const p = document.createElement("p");
    p.textContent = prod.description;
    meta.appendChild(p);

    // ações (opcionais)
    // const actions = document.createElement("div");
    // actions.className = "actions";
    // if (prod.affiliate) {
    //     const buy = document.createElement("a");
    //     buy.className = "btn btn-primary";
    //     buy.href = prod.affiliate;
    //     buy.target = "_blank";
    //     buy.rel = "noopener noreferrer nofollow";
    //     buy.textContent = "Ver no Mercado Livre";
    //     actions.appendChild(buy);
    // } else {
    //     const info = document.createElement("a");
    //     info.className = "btn btn-ghost";
    //     info.href = "#" + (prod.id || "");
    //     info.textContent = "Referência";
    //     actions.appendChild(info);
    // }
    // meta.appendChild(actions);

    article.appendChild(meta);
    return article;
}

// Renderiza todos os produtos no container
const container = document.getElementById("productContainer");
products.forEach((prod) => {
    const art = createProductArticle(prod);
    container.appendChild(art);
});

// Acessibilidade: foco no primeiro produto ao carregar
window.addEventListener("load", () => {
    const first = document.querySelector(".product");
    if (first) first.setAttribute("tabindex", "-1");
});
