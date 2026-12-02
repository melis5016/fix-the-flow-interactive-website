// 1. selecteer al de iconen (svg'tjes binnen de lijst van iconen)

const colour = document.querySelector(".colourInput");
const icons = document.querySelector(".iconList path");

console.log("js should be working");

// 2. wacht tot er verandering is in de color input  (waarschijnlijk met de "change" event ipv de "input event", zodat de verandering pas plaatsvindt op confirmation)

colour.addEventListener("change", (event) => {
    console.log("colour function fired!");
    icons.setAttribute("fill", colour.value);
});

// 3. verander de kleur van al die iconen naar de geselecteerde kleur. (ik weet niet zeker of dit met een class kan. Misschien een custom property doorgeven aan de css? misschien in de html toepassen, zodat als je de svg kopieeert, je ook de geselecteerde kleur krijgt?)

function colourSvgs(){
    
}