/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/

let num1 = Math.round(Math.random() * 100)
let num2 = Math.round(Math.random() * 100)

console.log("ESERCIZIO 1")
console.log("Numero 1: " + num1 + ". Numero 2: " + num2 + ".")

if (num1 > num2) {
  console.log("Il numero 1 è il più grande")
} else {
  console.log("Il numero 2 è il più grande")
}

/* ESERCIZIO 2
Scrivi un algoritmo che mostri "not equal" in console se un numero intero fornito è diverso da 5.
*/

let num3 = Math.round(Math.random() * 5)

console.log("ESERCIZIO 2")
console.log("Numero: " + num3)
if (num3 !== 5) {
  console.log("not equal")
}

/* ESERCIZIO 3
Scrivi un algoritmo che mostri "divisibile per 5" in console se un numero fornito è perfettamente divisibile per 5 (suggerimento: usa l'operatore modulo)
*/

let num4 = Math.round(Math.random() * 50)

console.log("ESERCIZIO 3")
console.log("Numero: " + num4)

if (num4 % 5 === 0) {
  console.log("divisibile per 5")
}

/* ESERCIZIO 4
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

let num5 = Math.round(Math.random() * 16)
let num6 = Math.round(Math.random() * 16)

console.log("ESERCIZIO 4")
console.log("Numero 1: " + num5 + ". Numero 2: " + num6 + ".")

if (num5 === 8 || num6 === 8) {
  console.log("Uno dei due numeri è ugule a 8")
} else if (num5 + num6 === 8 || num5 - num6 === 8) {
  console.log("I due numeri sommati/sottratti danno come risultato 8")
}

/* ESERCIZIO 5
  Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
  C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
  Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/

let totalShoppingCart = Math.round(Math.random() * 100)
let shippingPrice = 10

console.log("ESERCIZIO 5")
console.log("Valore carrello: " + totalShoppingCart)

if (totalShoppingCart >= 50) {
  console.log("Costo totale: " + totalShoppingCart)
} else {
  let priceUpdateShipping = totalShoppingCart + shippingPrice
  console.log("Costo totale: " + priceUpdateShipping)
}

/* ESERCIZIO 6
  Stai lavorando su un sito di e-commerce. Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando come prima se le spedizioni sono gratuite oppure no e e calcolando il totale.
*/

console.log("ESERCIZIO 6")

newPriceBlackFriday = totalShoppingCart / 1.25
console.log("Valore carrello: " + newPriceBlackFriday)

if (newPriceBlackFriday >= 50) {
  console.log("Costo totale: " + newPriceBlackFriday)
} else {
  priceUpdateShipping = newPriceBlackFriday + shippingPrice
  console.log("Costo totale: " + priceUpdateShipping)
}

/* ESERCIZIO 7
  Crea tre variabili, e assegna un valore numerico a ciascuna di esse.
  Utilizzando un blocco condizionale, crea un algoritmo per ordinarle secondo il loro valore, dal più alto al più basso.
  Alla fine mostra il risultato in console.
*/

console.log("ESERCIZIO 7")

let num7 = Math.round(Math.random() * 100)
let num8 = Math.round(Math.random() * 100)
let num9 = Math.round(Math.random() * 100)

let primo
let secondo
let terzo

if (num7 >= num8 && num7 >= num9) {
  primo = num7
  if (num8 >= num9) {
    secondo = num8
    terzo = num9
  } else {
    secondo = num9
    terzo = num8
  }
} else if (num8 >= num7 && num8 >= num9) {
  primo = num8
  if (num7 >= num9) {
    secondo = num7
    terzo = num9
  } else {
    secondo = num9
    terzo = num7
  }
} else {
  primo = num9
  if (num7 >= num8) {
    secondo = num7
    terzo = num8
  } else {
    secondo = num8
    terzo = num7
  }
}

console.log("Numeri ordinati: " + primo + " " + secondo + " " + terzo)

/* ESERCIZIO 8
  Crea un algoritmo per verificare che un valore fornito sia un numero oppure no (suggerimento: cerca su un motore di ricerca "typeof").
*/

console.log("ESERCIZIO 8")

let valoreFornito = "Ciaoa"

if (typeof valoreFornito === "number") {
  console.log("Il valore fornito è un numero: " + valoreFornito)
} else {
  console.log("Il valore fornito non è un numero: " + valoreFornito)
}

/* ESERCIZIO 9
Crea un algoritmo per controllare se un numero fornito sia pari o dispari (suggerimento: cerca l'operatore modulo su un motore di ricerca)
*/

console.log("ESERCIZIO 9")

let num10 = Math.round(Math.random() * 100)

if (num10 % 2 === 0) {
  console.log(num10 + " è un numero pari.")
} else {
  console.log(num10 + " è un numero dispari.")
}

/* ESERCIZIO 10
  Modifica la logica del seguente algoritmo in modo che mostri in console il messaggio corretto in ogni circostanza.
  let val = 7
  if (val < 10) {
      console.log("Meno di 10");
    } else if (val < 5) {
      console.log("Meno di 5");
    } else {
      console.log("Uguale a 10 o maggiore");
    }
*/

console.log("ESERCIZIO 10")

let val = 7
if (val < 5) {
  console.log("Meno di 5")
} else if (val < 10) {
  console.log("Meno di 10")
} else {
  console.log("Uguale a 10 o maggiore")
}

/* ESERCIZIO 11
  Fornito il seguente oggetto, scrivi del codice per aggiungere una proprietà "city", il cui valore sarà "Toronto".
*/

const me = {
  name: "John",
  lastName: "Doe",
  skills: ["javascript", "html", "css"],
}
console.log("ESERCIZIO 11")

me.city = "Toronto"
console.log(me)

/* ESERCIZIO 12
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere la proprietà "lastName".
*/
console.log("ESERCIZIO 12")

delete me.lastName
console.log(me)

/* ESERCIZIO 13
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere l'ultimo elemento della proprietà "skills".
*/
console.log("ESERCIZIO 13")

me.skills.pop()
console.log(me)

/* ESERCIZIO 14
  Scrivi del codice per creare un array inizialmente vuoto. Riempilo successivamente con i numeri da 1 a 10.
*/

console.log("ESERCIZIO 14")
let list = []
list.unshift(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)

console.log(list)

/* ESERCIZIO 15
  Scrivi del codice per sostituire l'ultimo elemento dell'array, ovvero il valore 10, con il valore 100.
*/

console.log("ESERCIZIO 15")
list.pop()
list.push(100)
console.log(list)
