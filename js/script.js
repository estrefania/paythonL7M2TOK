alert("¡JavaScript cargando!");

const btn = document.getElementById('btnArriba');

btn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

$(document).ready(function () {
    // 1. Cambia el color de la lista a azul (o el que prefieras)
    $("#miLista li").css("color", "blue");

    // 2. Agrega dinámicamente el cuarto elemento
    $("#miLista").append("<li>Cuarto elemento agregado con jQuery</li>");

    // Mantenemos tu función de scroll si la quieres seguir usando
    $('#btnArriba').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 'slow');
    });
});
//​¿Qué es jQuery?: Es una librería de JavaScript diseñada para simplificar la forma en que interactuamos con el HTML (DOM), manejar eventos y animaciones. Su lema es "Escribe menos, haz más".//
//​jQuery vs JavaScript puro: Conviene usar jQuery cuando necesitas dar soporte a navegadores muy antiguos o cuando quieres hacer manipulaciones complejas del DOM o animaciones de forma rápida con poco código.//
//​Relación con Bootstrap: Las versiones anteriores de Bootstrap (hasta la v4) dependían de jQuery para funcionar (menús desplegables, modales, etc.). La versión actual (v5) ya no lo necesita, pero siguen siendo muy compatibles.//
//​Plugins: Un plugin es un complemento de código ya escrito que añade una función específica (como un carrusel de fotos). Se recomienda usarlos para no "reinventar la rueda" en funciones comunes.//