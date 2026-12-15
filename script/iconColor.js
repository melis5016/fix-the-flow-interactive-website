// 1. selecteer de svg'tjes
const icons = document.querySelectorAll("main path");

// kijk welke kleur ze moeten worden
const colour = sessionStorage.getItem("colour");


// 3. verander de svg'tjes naar de correcte kleur

icons.forEach(icon => {
    icon.setAttribute("fill", colour);
});