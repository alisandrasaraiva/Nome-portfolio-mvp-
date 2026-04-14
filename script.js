const projetos = [
  {
    nome: "Projeto 1",
    descricao: "Site em HTML e CSS",
    link: "#"
  },
  {
    nome: "Projeto 2",
    descricao: "App com JavaScript",
    link: "#"
  }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.classList.add("projeto");

  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}" target="_blank">Ver projeto</a>
  `;

  container.appendChild(div);
});