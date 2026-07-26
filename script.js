// Elementos
const portada = document.querySelector(".portada");

const album = document.getElementById("album");
const espeAlbum = document.getElementById("espeAlbum");

const botonAmigos = document.getElementById("amigos");
const botonEspe = document.getElementById("espe");

// Ocultar todo al iniciar
album.style.display = "none";
espeAlbum.style.display = "none";

// Abrir álbum de amigos
botonAmigos.addEventListener("click", () => {

    portada.style.display = "none";
    album.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Abrir carta de Esperanza
botonEspe.addEventListener("click", () => {

    portada.style.display = "none";
    espeAlbum.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

function volverInicio(){

    document.querySelector(".portada").style.display = "block";
    document.getElementById("album").style.display = "none";
    document.getElementById("espeAlbum").style.display = "none";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}