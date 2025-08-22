try {

    const nombre = prompt("Ingresa tu nombre completo:");
    let edad = Number(prompt("Ingresa tu edad:"));
    const ocupacion = prompt("Ingresa tu ocupación:");

    let edadConfirmada = prompt("Confirma tu edad ingresándola nuevamente:");
    edad = Number(edadConfirmada);

    if (nombre === "") {
        throw new Error("El nombre no puede estar vacío.");
    }

    if (isNaN(edad) || edad < 18) {
        throw new Error("Edad inválida o menor de 18. Debes ser mayor de edad.");
    }

    function crearPerfil(nombre, edad, ocupacion) {
        return `Hola, ${nombre}. Tienes ${edad} años y eres un/a ${ocupacion}.`;
    }

    console.log(crearPerfil(nombre, edad, ocupacion));

    const hobbies = [];
    for (let i = 0; i < 3; i++) {
        const hobby = prompt(`Ingresa tu hobby #${i + 1}:`);
        hobbies.push(hobby);
    }

    console.log("Tus hobbies son:");
    hobbies.forEach((hobby, index) => {
        console.log(`${index + 1}. ${hobby}`);
    });

    const perfilUsuario = {
        nombre: nombre,
        edad: edad,
        ocupacion: ocupacion,
        hobbies: hobbies
    };

    function crearPerfilHTML(usuario) {
        let hobbiesHTML = '';
        usuario.hobbies.forEach(hobby => {
            hobbiesHTML += `<li>${hobby}</li>`;
        });

        return `
            <h2>Perfil de ${usuario.nombre}</h2>
            <p><strong>Edad:</strong> ${usuario.edad} años</p>
            <p><strong>Ocupación:</strong> ${usuario.ocupacion}</p>
            <h3>Hobbies:</h3>
            <ul>${hobbiesHTML}</ul>
        `;
    }

    const perfilContainer = document.getElementById('perfil-container');
    perfilContainer.innerHTML = crearPerfilHTML(perfilUsuario);

} catch (error) {
    alert("Ocurrió un error: " + error.message);
    console.error(error);
}
