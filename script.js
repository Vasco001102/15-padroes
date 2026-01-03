function quadradoCheio() {
    var n = 5;
    var resultado = '';
    for(var i=0; i<n; i++) {
        for(var j=0; j<n; j++) {
            resultado += '* ';
        }
        resultado += '\n';
    }
    return resultado;
}

function quadradoOco() {
    var n = 5;
    var resultado = '';
    for(var i=0; i<n; i++) {
        for(var j=0; j<n; j++) {
            if(i==0 || i==n-1 || j==0 || j==n-1) {
                resultado += '* ';
            } else {
                resultado += '  ';
            }
        }
        resultado += '\n';
    }
    return resultado;
}

function trianguloRetangulo() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=1; j<=i; j++) {
            resultado += '* ';
        }
        resultado += '\n';
    }
    return resultado;
}

function trianguloEsquerdo() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=n; j>i; j--) {
            resultado += '  ';
        }
        for(var k=1; k<=i; k++) {
            resultado += '* ';
        }
        resultado += '\n';
    }
    return resultado;
}

function trianguloDescendente() {
    var n = 5;
    var resultado = '';
    for(var i=n; i>=1; i--) {
        for(var j=1; j<=i; j++) {
            resultado += '* ';
        }
        resultado += '\n';
    }
    return resultado;
}

function trianguloOco() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=1; j<=i; j++) {
            if(j==1 || j==i || i==n) {
                resultado += '* ';
            } else {
                resultado += '  ';
            }
        }
        resultado += '\n';
    }
    return resultado;
}

function piramide() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            resultado += '*';
        }
        resultado += '\n';
    }
    return resultado;
}

function piramideInvertida() {
    var n = 5;
    var resultado = '';
    for(var i=n; i>=1; i--) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            resultado += '*';
        }
        resultado += '\n';
    }
    return resultado;
}

function piramideOca() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            if(k==1 || k==2*i-1 || i==n) {
                resultado += '*';
            } else {
                resultado += ' ';
            }
        }
        resultado += '\n';
    }
    return resultado;
}

function diamante() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            resultado += '*';
        }
        resultado += '\n';
    }
    for(var i=n-1; i>=1; i--) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            resultado += '*';
        }
        resultado += '\n';
    }
    return resultado;
}

function diamanteOco() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            if(k==1 || k==2*i-1) {
                resultado += '*';
            } else {
                resultado += ' ';
            }
        }
        resultado += '\n';
    }
    for(var i=n-1; i>=1; i--) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            if(k==1 || k==2*i-1) {
                resultado += '*';
            } else {
                resultado += ' ';
            }
        }
        resultado += '\n';
    }
    return resultado;
}

function ampulheta() {
    var n = 5;
    var resultado = '';
    for(var i=n; i>=1; i--) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            resultado += '*';
        }
        resultado += '\n';
    }
    for(var i=2; i<=n; i++) {
        for(var j=n; j>i; j--) {
            resultado += ' ';
        }
        for(var k=1; k<=2*i-1; k++) {
            resultado += '*';
        }
        resultado += '\n';
    }
    return resultado;
}

function pascalDireita() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=1; j<=i; j++) {
            resultado += '* ';
        }
        resultado += '\n';
    }
    for(var i=n-1; i>=1; i--) {
        for(var j=1; j<=i; j++) {
            resultado += '* ';
        }
        resultado += '\n';
    }
    return resultado;
}

function pascalEsquerda() {
    var n = 5;
    var resultado = '';
    for(var i=1; i<=n; i++) {
        for(var j=n; j>i; j--) {
            resultado += '  ';
        }
        for(var k=1; k<=i; k++) {
            resultado += '* ';
        }
        resultado += '\n';
    }
    for(var i=n-1; i>=1; i--) {
        for(var j=n; j>i; j--) {
            resultado += '  ';
        }
        for(var k=1; k<=i; k++) {
            resultado += '* ';
        }
        resultado += '\n';
    }
    return resultado;
}

function coracao() {
    var n = 6;
    var resultado = '';
    for(var i=Math.floor(n/2); i<=n; i+=2) {
        for(var j=1; j<n-i; j+=2) {
            resultado += ' ';
        }
        for(var j=1; j<=i; j++) {
            resultado += '*';
        }
        for(var j=1; j<=n-i; j++) {
            resultado += ' ';
        }
        for(var j=1; j<=i; j++) {
            resultado += '*';
        }
        resultado += '\n';
    }
    for(var i=n; i>=1; i--) {
        for(var j=i; j<n; j++) {
            resultado += ' ';
        }
        for(var j=1; j<=(i*2)-1; j++) {
            resultado += '*';
        }
        resultado += '\n';
    }
    return resultado;
}


window.onload = function() {
    document.getElementById("padrao1").textContent = quadradoCheio();
    document.getElementById("padrao2").textContent = quadradoOco();
    document.getElementById("padrao3").textContent = trianguloRetangulo();
    document.getElementById("padrao4").textContent = trianguloEsquerdo();
    document.getElementById("padrao5").textContent = trianguloDescendente();
    document.getElementById("padrao6").textContent = trianguloOco();
    document.getElementById("padrao7").textContent = piramide();
    document.getElementById("padrao8").textContent = piramideInvertida();
    document.getElementById("padrao9").textContent = piramideOca();
    document.getElementById("padrao10").textContent = diamante();
    document.getElementById("padrao11").textContent = diamanteOco();
    document.getElementById("padrao12").textContent = ampulheta();
    document.getElementById("padrao13").textContent = pascalDireita();
    document.getElementById("padrao14").textContent = pascalEsquerda();
    document.getElementById("padrao15").textContent = coracao();
};