const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll(".btn");


botones.forEach(boton => {
    boton.addEventListener("click", () => {
        
        const botonPresionado = boton.textContent;

        if(boton.id === "c"){
            pantalla.value = "0";
            return;
        }

        try {
            if(boton.id === "igual"){
                pantalla.value = eval(pantalla.value);
                return;
            }
        } catch (error) {
            pantalla.value = "Error!"
        }

        if(pantalla.value === "0" || pantalla.value === "Error!"){
            pantalla.value = botonPresionado;
        }else{
            pantalla.value += botonPresionado;
        }
       })

})