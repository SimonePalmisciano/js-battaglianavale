/*STEP 1: PREPARAZIONE
 *  - Crea un array vuoto chiamato 'campoDiBattaglia'.
 *  - Usa un ciclo FOR per riempirlo con 10 zeri (0).
 *    (0 = acqua, 1 = nave).*/

let campoDiBattaglia = []; // creato array vuoto

for (let i = 0; i < 10; i++) { // indice 0, aggiungi uno fino a che non ripeti dieci cicli
    campoDiBattaglia.push(0); // push 0 in array
    
    /*====== OPPURE====== 
    const cellaCampo = 0;
    campoDiBattaglia.push(cellaCampo);*/
}

 console.log(campoDiBattaglia); // yuhuuu!

 /*  * STEP 2: NASCONDI LA NAVE
 *  - Genera un numero casuale tra 0 e 9 (estremi inclusi).
 *    Suggerimento: Math.floor(Math.random() * 10).
 *  - Usa questo numero come indice per inserire '1' nell'array.
 *  - NOTA: Non stampare l'array in console ora, altrimenti l'utente barerà! */

const posizioneNave = Math.floor(Math.random() * 10 ); // math.floor per arrotondare; math.random genera numero random > 0 e < 1; *10 per renderlo int
console.log(posizioneNave);

campoDiBattaglia[posizioneNave] = 1; // inserito 1 in maniera random dentro array

console.log(campoDiBattaglia);

/*
 * STEP 3: GIOCA
 *  - Imposta un ciclo FOR che giri per un massimo di 5 volte (i tentativi).
 *  - Ad ogni giro:
 *    1. Usa prompt() per chiedere all'utente un numero da 0 a 9.
 *    2. Trasforma l'input in numero (parseInt o Number).
 *    3. Controlla la posizione nell'array:
 *       - Se vale 1 -> HAI VINTO! (Stampa messaggio ed esci con 'break'
 */ 
 
let vittoria = false;

for (let z = 0; (z < 5) && (vittoria === false); z++) { // se utente ha vinto e tentativi minori di 5, esci, altrimenti avanti tutta
    let tentativo = parseInt(prompt('Yarrr, affonda la nave! Inserisci un numero da 0 a 9','inserisci un numero'));
    console.log(tentativo);

    if    (campoDiBattaglia[tentativo] === 1) { // controllo se la posizione di tentativo corrisponde a 1=nave
        console.log('Yoho! Affondato!');
        vittoria = true;
        
    }  else {
        console.log('Acquaaaaaaaaaaaa....')
    }

}

if (vittoria === false) {
        console.log('GAME OVER!!!');
        
    }
