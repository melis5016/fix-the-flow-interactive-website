// 1. selecteer al de iconen (svg'tjes binnen de lijst van iconen)

const colour = document.querySelector(".colourInput");
const icons = document.querySelectorAll(".iconList path");

// zorg dat een eventueel eerder geselecteerde kleur behouden blijft
colour.value = sessionStorage.getItem("colour");
colourSvgs();

// 2. wacht tot er verandering is in de color input met de "input" event. Op deze manier kan de gebruiker meteen zien hoe de kleur eruitziet voor de iconen

colour.addEventListener("input", colourSvgs);

// 3. verander de kleur van al die iconen naar de geselecteerde kleur. (ik weet niet zeker of dit met een class kan. Misschien een custom property doorgeven aan de css? misschien in de html toepassen, zodat als je de svg kopieeert, je ook de geselecteerde kleur krijgt?)

function colourSvgs(){
    // een foreach wil eigenlijk zeggen, ga de hele array langs en voer op elke entry deze functie uit. Ik zeg hier dus eigenlijk: verander de kleur van ieder icoon één voor één
    icons.forEach(icon => {
        icon.setAttribute("fill", colour.value);
    });
    //zet trouwens ook de kleur in sessionStorage, dan kunnen we er op de detailpagina bij
    sessionStorage.setItem("colour", colour.value);
}