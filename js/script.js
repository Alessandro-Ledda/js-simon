
//Descrizione:
//Visualizzare in pagina 5 numeri casuali. Da lì parte un timer di 30 secondi.
//Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui l'utente deve inserire i numeri che ha visto precedentemente, nell'ordine che preferisce.

//Dopo che sono stati inseriti i 5 numeri, il software dice quanti e quali dei numeri da indovinare sono stati individuati.

//NOTA: non è importante l'ordine con cui l'utente inserisce i numeri, basta che ne indovini il più possibile.

//BONUS:
//Inseriamo la validazione: se l'utente mette due numeri uguali o inserisce cose diverse da numeri lo blocchiamo in qualche modo.,
//Se l’utente ha inserito qualcosa di non valido, segnaliamolo visivamente nel form.


//-------------------------------SVOLGIMENTO-----------------------------------


//PARTE DIPREPARAZIONE
//SELEZIONO TUTTI I CAMPI
const inputs = document.querySelectorAll(".form-control");
//SELEZIONO IL FORM DI RIFERIMENTO
const form = document.getElementById("answers-form");
//SELEZIONIAMO IL COUTDOWN DI RIMERIMENTO
const countD = document.getElementById("countdown");
//SELEZIONO IL PARAGRAFO DI RIFERIMENTO
const paragraf = document.getElementById("instructions");
// seleziono area numeri casuali
const numbersList = document.getElementById("numbers-list");

//ELABORAZIONE E PARTE DI OUTPUT

//CREAZIONE COUTDOWN


//FUNZIONE PER CREARE UN ARRAY DI TOT NUMERI UNIVOCI
function getRandomNum(min, max, tot) {
    const numArr = [];
    while (numArr.length < tot) {
        const randomNum = genRandomNum(min, max);

        if (!numArr.includes(randomNum)) {
            numArr.push(randomNum);
        }
    }

    return numArr;
}

// EVOCO FUNZIONE PER GENERARE 5 NUMERI CASUALI
const numeriCasuali = getRandomNum(1, 50, 5);

//STAMPO SU HTML
numbersList.innerHTML = numeriCasuali.join(" - ");

//VAR CONTEGGIO
let seconds = 10; //30secondi, sostituisco a fine esercizio

//INSERIAMO OUTPUT AGGIORNAMENTO SECONDI
countD.innerText = seconds;

//GESTIAMO OGNI SECONDO ALL'AGGIORMANTO DELL'OUTPUT
const clock = setInterval(() => {

    if (seconds === 0) {
        //BLOCCO RIPETIZONE
        clearInterval(clock);
        //NASCONDO I NUMERI CASUALI
        if (numbersList) numbersList.classList.add("d-none");
        //FINE CORSE STAMPIAMO UN MESSAGGIO
        paragraf.innerText = "Fornisci i 5 numeri visti in precendenza"
        form.classList.remove("d-none");
        
    } else {
        //OGNI SECONDO SCALA DI 1 UNITA'
        seconds = seconds - 1;
        countD.innerText = seconds;
    }

}, 1000);
const messaggio = document.getElementById("message");

// -------------------- GESTIONE INVIO FORM --------------------



//GENERAZIONE 5 NUMERI CASUALI UNIVOCI
//FUNZIONE PER CREARE UN ARRAY DI TOT NUMERI UNIVOCI
function genRandomNum(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

//GESTIONE INVIO FORM
form.addEventListener("submit", function(event) {
    event.preventDefault(); // blocca il refresh della pagina

    //LETTURA NUMERI UTENTE 
    const userNums = [];
    inputs.forEach(input => {
        userNums.push(Number(input.value));
    });

    //CONFRONTO DEI NUMERI INDOVINATI CON QUELLI CASUALI (ARRAY)
    //let indovinati = [];
    // Iteriamo su ogni numero che l'utente ha inserito
    //for (let i = 0; i < userNums.length; i++) {
    //let numero = userNums[i];
    
    // Verifichiamo se il numero è presente tra i numeri casuali
    //if (numeriCasuali.includes(numero)) {
        // Se è presente, aggiungiamolo all'array degli indovinati
        //indovinati.push(numero);
    //}
}

    //CONFRONTO DEI NUMERI INDOVINATI CON QUELLI CASUALI (ARRAY) ALTERNATIVO
    const indovinati = userNums.filter(n => numeriCasuali.includes(n));

    //OUTPUT(MESSAGGIO FINE GIOCO)
    if (indovinati.length > 0) {
        messaggio.innerText = `Hai indovinato: ${indovinati.join(" - ")}`;//SEPARATO DA TRATTINI
    } else {
        messaggio.innerText = "Hai sbagliato tutto!";

        //BLOCCO DEL GIOCO
        inputs.forEach(input => input.disabled = true);
        form.querySelector("button").disabled = true;
    }
});

//STAMPARLI NEL FORM DI RIFERIMENTO

//VERIFICARLI CON QUELLI GENERATI RANDOM IN PRECENDEZA
//SRAMPO MESSAGGIO
//I NUMERI INDOVINATI E QUALI
//NON HAI INDOVINATO NESSUN NUMERO
