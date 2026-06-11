const buttons = document.querySelectorAll('.btn-menu');
const sections = document.querySelectorAll('.contenido-seccion');

buttons.forEach(button => {
    button.addEventListener('click', () => {

        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const target = button.dataset.target;

        sections.forEach(section => {
            if (section.id === target) {
                section.style.display = "block";
            } else {
                section.style.display = "none";
            }
        });
    });
});

document.getElementById("bienvenida").style.display = "block";
document.getElementById("perfil").style.display = "none";
