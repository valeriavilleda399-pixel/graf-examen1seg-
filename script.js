const image = document.getElementById('image');

const configurarBoton = (id, size) => {
    document.getElementById(id).addEventListener('click', () => {
        image.style.width = size;
    });
};

configurarBoton('xSmallBtn', '80px');
configurarBoton('smallBtn', '150px');
configurarBoton('mediumBtn', '300px');
configurarBoton('largeBtn', '450px');
configurarBoton('xLargeBtn', '600px');