// 3 | Keuzes: festival
let leeftijd = 15;

// 🥉 Brons

 //if(leeftijd >= 18) {
   // console.log("Welkom! Je mag ook naar de afterparty.");
// }
    // else if(leeftijd < 18 && leeftijd >= 16){
      //  console.log("Welkom op het festival!");
    //} else { 
      //  console.log("Sorry, alleen met een volwassene");
    // }
    


// 🥈 Zilver (zet de nieuwe variabelen hier, bij leeftijd mag ook)
let heeftTicket = true;
let metVolwassene = true;

if(leeftijd >= 18 && heeftTicket === true) {
    console.log("Welkom! Je mag ook naar de afterparty.");

} else if(leeftijd < 18 && leeftijd >= 16 && heeftTicket === true){
        console.log("Welkom op het festival!");
   
}  else if(leeftijd < 16  && heeftTicket === true && metVolwassene === true ){
        console.log("Welkom op het festival!");

       } else if(leeftijd < 16 && heeftTicket === true && metVolwassene === false){
        console.log("Sorry, alleen met een volwassene");
         
       } else { console.log("Geen ticket,Geen toegang");
       
       }
    

    





// 🥇 Goud

// 🖥️ Op de pagina (goud): document.querySelector("#uitvoer").textContent = ...
