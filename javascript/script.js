// ---------------MUSICA------------------

const playPauseBtn = document.getElementById("playPauseBtn");
const playPauseIcon = document.getElementById("playPauseIcon");
const music = document.getElementById("music");

playPauseBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        playPauseIcon.classList.replace("fa-play", "fa-pause");
    } else {
        music.pause();
        playPauseIcon.classList.replace("fa-pause", "fa-play");
    }
});



// -----------TEMPORIZADOR----------------


// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Configura aquí la fecha y hora objetivo en el formato deseado
    const fechaObjetivo = new Date("June 28, 2026 21:30:00").getTime();
  
    function updateTimer() {
      const ahora = new Date().getTime();
      const tiempoRestante = fechaObjetivo - ahora;
  
      if (tiempoRestante <= 0) {
        document.querySelector('.temporizador__mensaje').textContent = "¡Ya llegó el gran día!";
        clearInterval(intervaloTemporizador);
        return;
      }
  
      const dias = Math.floor(tiempoRestante / (1000 * 60 * 60 * 24));
      const horas = Math.floor((tiempoRestante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutos = Math.floor((tiempoRestante % (1000 * 60 * 60)) / (1000 * 60));
      const segundos = Math.floor((tiempoRestante % (1000 * 60)) / 1000);
  
      // Actualiza los valores del temporizador
      document.querySelectorAll('.temporizador__valor').forEach((elemento, indice) => {
        elemento.textContent = [dias, horas, minutos, segundos][indice].toString().padStart(2, '0');
      });
    }
  
    updateTimer(); // Actualiza el temporizador inicialmente
    const intervaloTemporizador = setInterval(updateTimer, 1000); // Actualiza cada segundo
  });




//   -------------FOTOS---------------------------



document.addEventListener("DOMContentLoaded", function() {
    var swiper = new Swiper(".mySwiper", {
        effect: "cards",
        grabCursor: true,
    });
  
    // Inicializar Fancybox
    $(".fancybox").fancybox({
        buttons: [
            "zoom",
            "slideShow",
            "fullScreen",
            "thumbs",
            "close"
        ],
        loop: true,
        infobar: true,
        arrows: true,
        protect: true,
        animationEffect: "fade",
        transitionEffect: "slide",
        transitionDuration: 500,
        touch: {
            vertical: false,
        },
        autoFocus: false,
    });
  });
  


// --------------CONFIRMAR ASISTENCIA------------------
  

document.getElementById('confirmar-asistencia').addEventListener('click', function () {
    const nombre = document.getElementById('name').value.trim();
    const asistencia = document.querySelector('input[name="asistencia"]:checked');

    if (!nombre) {
        alert('Por favor, ingresa tu nombre.');
        return;
    }

    if (!asistencia) {
        alert('Por favor, selecciona si asistirás o no.');
        return;
    }

    const mensaje = `Hola, mi nombre es ${nombre}, quiero confirmar que ${asistencia.value}.`;
    const numeroWhatsApp = '543816591298';
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, '_blank');
});


// --------------PLAYLIST------------------


function enviarWhatsApp() {
    var nombre = document.getElementById("nombre").value;
    var recomendacion = document.getElementById("recomendacion").value;
    var url = '543816591298';
    
    if (nombre.trim() === "" || recomendacion.trim() === "") {
        alert("Por favor, completa ambos campos.");
        return;
    }
    
    var mensaje = `Hola, mi nombre es ${nombre} y mi tema recomendado es ${recomendacion}`;
    var whatsappUrl = `https://wa.me/${url}?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, "_blank");
}



// --------------------------------gift---------------------------------

document.addEventListener('DOMContentLoaded', function () {
    const boton = document.getElementById('mostrarBoton');
    const textoDesplegable = document.getElementById('textoDesplegable');
  
    boton.addEventListener('click', function () {
      textoDesplegable.classList.toggle('mostrar');
    });
  });
  
  
  function copyText() {
    var aliasText = document.getElementById('alias').innerText; // Obtener el texto del alias
    var tempInput = document.createElement('input');
    tempInput.value = aliasText;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
  
    // Mostrar el mensaje de "¡Copiado!"
    var copyMessage = document.getElementById('copyMessage');
    copyMessage.style.display = 'block';
    setTimeout(function() {
        copyMessage.style.display = 'none';
    }, 1500); // Ocultar el mensaje después de 1.5 segundos
  }
  
  
  
  function copyCbuText() {
    const aliasText = document.getElementById('cbuAlias').textContent;
    const copyMessage = document.getElementById('copyCbuMessage');
  
    const textarea = document.createElement('textarea');
    textarea.value = aliasText;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  
    copyMessage.style.display = 'block';
    setTimeout(() => {
        copyMessage.style.display = 'none';
    }, 2000);
  }
  
  