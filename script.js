let brilho = 100;
let tamanhoFonte = 18;

function aumentarBrilho() {
    brilho += 10;

    if (brilho > 200) {
        brilho = 200;
    }

    document.body.style.filter = `brightness(${brilho}%)`;
}

function diminuirBrilho() {
    brilho -= 10;

    if (brilho < 50) {
        brilho = 50;
    }

    document.body.style.filter = `brightness(${brilho}%)`;
}

function aumentarFonte() {
    tamanhoFonte += 2;
    document.documentElement.style.setProperty(
        '--fonte',
        tamanhoFonte + 'px'
    );
}

function diminuirFonte() {
    tamanhoFonte -= 2;

    if (tamanhoFonte < 12) {
        tamanhoFonte = 12;
    }

    document.documentElement.style.setProperty(
        '--fonte',
        tamanhoFonte + 'px'
    );
}