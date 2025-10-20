document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "linear-gradient(180deg, violet, plum)";
document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";
document.body.style.minHeight = "100vh";

const title = document.createElement("h1");
title.textContent = "projects";
title.style.color = "blue";
title.style.textTransform = "capitalize";
title.style.margin = "30px 0";
document.body.appendChild(title);

const container = document.createElement("div");
container.style.display = "grid";
container.style.gridTemplateColumns = "repeat(auto-fit, minmax(150px, 1fr))";
container.style.gap = "20px";
container.style.width = "90%";
container.style.maxWidth = "1000px";
container.style.justifyItems = "center";
document.body.appendChild(container);

for (let i = 1; i <= 18; i++) {
  const card = document.createElement("div");
  card.style.width = "150px";
  card.style.height = "100px";
  card.style.background = "white";
  card.style.borderRadius = "10px";
  card.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  card.style.display = "flex";
  card.style.flexDirection = "column";
  card.style.justifyContent = "center";
  card.style.alignItems = "center";
  card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
  card.style.cursor = "pointer";

  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-5px)";
    card.style.boxShadow = "0 8px 15px rgba(0,0,0,0.3)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
  });

  const projectTitle = document.createElement("h3");
  projectTitle.textContent = `project ${i}`;
  projectTitle.style.color = "purple";
  projectTitle.style.margin = "0";

  const author = document.createElement("p");
  author.textContent = "yassa";
  author.style.color = "purple";
  author.style.margin = "5px 0 0 0";
  author.style.fontSize = "14px";

  card.appendChild(projectTitle);
  card.appendChild(author);
  container.appendChild(card);
}
