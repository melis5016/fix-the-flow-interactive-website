// 1. selecteer al de iconen (svg'tjes binnen de lijst van iconen)

const colour = document.querySelector(".colourInput");
const icons = document.querySelectorAll(".iconList path");

// 2. wacht tot er verandering is in de color input  (waarschijnlijk met de "change" event ipv de "input event", zodat de verandering pas plaatsvindt op confirmation)

colour.addEventListener("change", colourSvgs);

// 3. verander de kleur van al die iconen naar de geselecteerde kleur. (ik weet niet zeker of dit met een class kan. Misschien een custom property doorgeven aan de css? misschien in de html toepassen, zodat als je de svg kopieeert, je ook de geselecteerde kleur krijgt?)

function colourSvgs(){
    // een foreach wil eigenlijk zeggen, ga de hele array langs en voer op elke entry deze functie uit. Ik zeg hier dus eigenlijk: verander de kleur van ieder icoon één voor één
    icons.forEach(icon => {
        icon.setAttribute("fill", colour.value);
    });
}