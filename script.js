// DOM TRAVERSING & MANIPULATION
// Sfruttando il DOM noi potremmo ALTERARE il contenuto della pagina GIA' precedentemente creata
// Oppure creare nuovi elementi da ZERO
// Potremo quindi INSERIRE/MODIFICARE/ELIMINARE qualsiasi cosa renderizzata al suo interno!
// Potremo anche fare modifiche nel tempo a partire da un'interazione con il nostro utente

// es. il click su un elemento che produce la visualizzazione di un pop-up che richiede conferma

// IL PROCESSO SI COMPONE DI DUE FASI:
// 1) SELEZIONE dell'elemento interessato (DOM Traversing) - prima seleziono l'elemento che mi interessa
// 2) MANIPOLAZIONE dell'elemento (DOM Manipulation) - e poi lo modifico effettivamente per: contenuto, stile, visibilità

// per selezionare i nostri elementi faremo SEMPRE riferimento ai metodi che il browser ci mette a disposizione
// tipicamente si parte sempre dal nodo principale del DOM che è: document

console.dir(document); // .dir vi mostra le proprietà di un nodo del DOM invece che visualizzarsi come tag html
// guardando i nodi troveremo contenute le informazioni che lo riguardano come anche i collegamenti a nodi di figli, fratelli, genitori
// e tutta una serie di proprietà che ci permetteranno la lettura/manipolazione dei suoi dati e stili

// _____________________ METODI CLASSICI ______________________

// 1) SELEZIONE PER ID
const thirdTitle = document.getElementById("third-title"); // ritornerà il DOM Node dell'elemento, se trovato, oppure null se non trovato
console.log(thirdTitle);
const mainList = document.getElementById("main-list");
console.log(mainList);

// 2) SELEZIONE PER CLASSE

const headerBtns = document.getElementsByClassName("header-btn"); // ritornerà SEMPRE una HTMLCollection di elementi, se trovati, oppure []
console.log(headerBtns);

const headerBtn = document.getElementsByClassName("header-btn")[0]; // selezioniamo subito il primo elemento, quello che ci interessa.
// SOLO COSI' otteniamo accesso ad un nodo del DOM che potremo manipolare
console.log(headerBtn);

const itemLists = document.getElementsByClassName("item-list");
console.log(itemLists);

// per avere accesso a TUTTI gli elementi di una collezione, per poterli poi modificare, dovremo necessariamente implementare un for loop!
// (i metodi degli array più recenti non funzionano con queste collezioni)

for (let i = 0; i < itemLists.length; i++) {
  const itemList = itemLists[i];
  console.log(itemList);
}

// 3) SELEZIONE PER TAG (element name)
const allLis = document.getElementsByTagName("li");
console.log(allLis);
// se volessimo usare metodi più moderni per ciclare una HTMLCollection potremmo convertirla in un vero array:
const allLisAsArray = Array.from(allLis);
allLisAsArray.forEach(li => console.log(li));

// const body = document.getElementsByTagName("body")[0]; // funziona ma sconveniente
// console.log(body);
console.log(document.body); // il body è uno dei pochi elementi già collegato all'interno di document, conviene usarlo così

// _____________________ METODI RECENTI - SELETTORI CSS ______________________

// 1) SELEZIONE SINGOLA TRAMITE SELETTORE CSS - questo metodo ritorna il primo nodo trovato, se ce ne dovessero essere altri (es. usando la classe) vi tornerà SOLO IL PRIMO!

// .querySelector(CSS SELECTOR)
const mainListQS = document.querySelector("#main-list"); // ricordati il # / consiglio: usa getElementById per selezionare un id
console.log(mainListQS);

const thirdListElement = document.querySelector("#main-list li:nth-of-type(3)"); // sfruttiamo selettori CSS avanzati per non dover fare lavoro ulteriore di selezione dopo
console.log(thirdListElement);

const footerBtn = document.querySelector(".footer-btn"); // ricordati il .
console.log(footerBtn);

const mainElement = document.querySelector("main");
console.log(mainElement);

// .querySelectorAll(CSS SELECTOR) - ritorna una NodeList che è una collezione più moderna rispetto alla HTMLCollection. Se non trova elementi ritorna la collezione vuota []

const allUls = document.querySelectorAll("ul");
console.log(allUls);

// in una NodeList il forEach è già presente, possiamo quindi usarlo per ciclare la collezione e avere accesso agli elementi interni
allUls.forEach(ul => console.log(ul));

// _____________________ RISALIRE I NODI DEL DOM (selezione verso l'alto) ______________________

// .parentNode

const startingPoint = itemLists[0];
console.log(startingPoint.parentNode); // <ul id="main-list"></ul>
console.log(startingPoint.parentNode.parentNode); // <main></main>

// .closest(CSS SELECTOR)
console.log(startingPoint.closest("#main-list")); // <ul id="main-list"></ul>
console.log(startingPoint.closest("main")); // <main></main>

// _____________________ ATTRAVERE IL DOM ORIZZONTALMENTE (selezione di fratelli) ______________________

// .previousElementSibling
console.log(mainListQS.previousElementSibling); // <p> adiacente superiore alla nostra lista

// .nextElementSibling
console.log(startingPoint.nextElementSibling); // <li> successivo al nostro starting point

const footer = mainElement.nextElementSibling;
console.log(footer);

// _____________________ MANIPOLARE I NODI DEL DOM ______________________

const h1 = document.querySelector("h1");
console.log(h1.innerText); // posso leggere il contenuto testuale

// modifichiamo il testo contenuto in un elemento
h1.innerText = "TI HO MODIFICATO!";

// modifichiamo il contenuto come HTML
thirdTitle.innerHTML = "HO MODIFICATO <u class='color-red'>ANCHE TE</u>";

// gestione di stile

// footerBtn.style.backgroundColor = "purple";
// footerBtn.style.color = "white";
// footerBtn.style.border = "none";
// footerBtn.style.fontSize = "20px";
// footerBtn.style.padding = "10px 20px";

// in alternativa
footerBtn.style = "background-color: purple; color: white; border: none; font-size: 20px; padding: 10px 20px"; // consiglio: prediligi sempre la creazione di una classe che poi applicherai all'elemento

// gestione di classi
const spanLogo = document.querySelector("header span");
// spanLogo.className = "big-and-bold"; // assicurati nell'usare .className che non ci siano altre classi applicate prima, altrimenti le rimuoverai tutte in un colpo solo!
spanLogo.classList.add("big-and-bold"); // in questo modo possiamo aggiungere una classe vicino ad altre esistenti
spanLogo.classList.remove("can-you-see-me"); // in questo modo possiamo aggiungere una classe vicino ad altre esistenti

const p = document.querySelector("main p");
// aggiungere un id a posteriori
p.id = "lone-p";
console.log(p);

// aggiungere attributi
const footerA = document.querySelector("footer a");
console.dir(footerA);

// attributi noti sono già inclusi all'interno del nodo e quindi direttamente modificabili
footerA.href = "https://epicode.com";
footerA.target = "_blank";
footerA.title = "se clicchi ti si apre una nuova scheda";

// leggere un attributo
// console.log(footerA.title);
console.log(footerA.getAttribute("title"));

// per attributi custom, useremo dei metodi specifici
// .setAttribute(nomeAttributo, valoreAttributo)

footerA.setAttribute("data-customattribute", true); // gli attributi custom creati con data-* possono venire poi letti come segue:
console.log(footerA.dataset.customattribute); // per leggere un attributo ti basterà agganciare la parte successiva al data-* alla proprietà dataset

// rimuovere attributi
// footerA.title = "";
footerA.removeAttribute("title");

// _____________________ RIMUOVERE I NODI DEL DOM ______________________
// footer.remove(); // questo mi rimuove l'intero footer

// _____________________ CREARE NUOVI NODI DEL DOM ______________________
// .createElement("tagName")

// creo l'elemento
const newDiv = document.createElement("div");
console.log(newDiv);

// lo manipolo
newDiv.className = "color-red";
newDiv.innerText = "Sono un nuovo DIV";
newDiv.style.padding = "10px";
newDiv.style.border = "2px solid red";

newDiv.id = "new-div";

// lo inerisco in una qualche altra posizione del DOM
footer.appendChild(newDiv); // in questo momento comincerà ad esistere nella pagina!

// creo un elemento immagine
const newImg = document.createElement("img");
// gli applico i connotati
newImg.src =
  "https://images.unsplash.com/photo-1754152728457-902f155ebcae?q=80&w=1466&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

newImg.alt = "peaceful man on a bike";
newImg.style.width = "100%";

// decido la posizione in cui inserirlo reperendo l'elemento associato
const imgArea = document.getElementById("img-area");

// inserisco in questo elemento l'immagine appena creata
imgArea.appendChild(newImg);

// ANTICIPAZIONE: evento click
// vado a collegare una funzione alla proprietà onclick di un nodo

// associo una funzione sulla proprietà onclick del nodo che verrà chiamata dal browser quando e SE l'elemento verrà cliccato
footerBtn.onclick = function () {
  footer.remove(); // una volta eseguita farà sparire il footer
};

console.dir(footerBtn);

// facciamo la stessa cosa sull'immagine, questa volta scatenando un cambio dell'immagine se la stessa verrà cliccata
newImg.onclick = function () {
  newImg.src =
    "https://images.unsplash.com/photo-1745172367007-a8481515e3b5?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
};
