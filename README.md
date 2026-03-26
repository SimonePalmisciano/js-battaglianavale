#Acqua??? \\/*
 * ==============================================
 * ESERCIZIO: BATTAGLIA NAVALE 1D
 * ==============================================
 * 
 * OBIETTIVO: Individuare e affondare una nave nascosta in un array di 10 caselle.
 * 
 * STEP 1: PREPARAZIONE
 *  - Crea un array vuoto chiamato 'campoDiBattaglia'.
 *  - Usa un ciclo FOR per riempirlo con 10 zeri (0).
 *    (0 = acqua, 1 = nave).
 * 
 * STEP 2: NASCONDI LA NAVE
 *  - Genera un numero casuale tra 0 e 9 (estremi inclusi).
 *    Suggerimento: Math.floor(Math.random() * 10).
 *  - Usa questo numero come indice per inserire '1' nell'array.
 *  - NOTA: Non stampare l'array in console ora, altrimenti l'utente barerà!
 * 
 * STEP 3: GIOCA
 *  - Imposta un ciclo FOR che giri per un massimo di 5 volte (i tentativi).
 *  - Ad ogni giro:
 *    1. Usa prompt() per chiedere all'utente un numero da 0 a 9.
 *    2. Trasforma l'input in numero (parseInt o Number).
 *    3. Controlla la posizione nell'array:
 *       - Se vale 1 -> HAI VINTO! (Stampa messaggio ed esci con 'break').
 *       - Se vale 0 -> ACQUA! (Stampa messaggio e continua).
 * 
 * STEP 4: GAME OVER
 *  - Se il ciclo finisce e l'utente non ha vinto, stampa un messaggio di sconfitta.
 *  - Comunica dove era nascosta la nave.
 * 
 * ==============================================
 */