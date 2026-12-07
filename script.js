// Menu burger
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => menu.classList.toggle('ouvert'));
menu.querySelectorAll('a').forEach(lien =>
  lien.addEventListener('click', () => menu.classList.remove('ouvert'))
);

// Envoi du formulaire sans recharger la page
const form = document.getElementById('formContact');
const retour = document.getElementById('retour');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  retour.textContent = 'Envoi en cours...';
  retour.style.color = '#333';

  try {
    const reponse = await fetch('traitement.php', {
      method: 'POST',
      body: new FormData(form)
    });
    const data = await reponse.json();

    retour.textContent = data.message;
    retour.style.color = data.succes ? 'green' : 'red';
    if (data.succes) form.reset();
  } catch (erreur) {
    retour.textContent = 'Erreur de connexion au serveur.';
    retour.style.color = 'red';
  }
});
(function () {
  const input = document.getElementById("task-input");
  const addBtn = document.getElementById("add-btn");
  const list = document.getElementById("task-list");
  const counter = document.getElementById("counter");
  const themeBtn = document.getElementById("theme-btn");
  if (!input || !addBtn || !list) return;

  function updateCounter() {
    const n = list.querySelectorAll("li:not(.done)").length;
    counter.textContent = n + (n > 1 ? " tâches restantes" : " tâche restante");
  }

  function addTask() {
    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;
    span.addEventListener("click", () => { li.classList.toggle("done"); updateCounter(); });

    const del = document.createElement("button");
    del.textContent = "Supprimer";
    del.addEventListener("click", () => { li.remove(); updateCounter(); });

    li.append(span, del);
    list.appendChild(li);
    input.value = "";
    input.focus();
    updateCounter();
  }

  addBtn.addEventListener("click", addTask);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") addTask(); });
  themeBtn.addEventListener("click", () => document.body.classList.toggle("dark"));
  updateCounter();
})();