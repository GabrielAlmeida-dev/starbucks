function trocarCopo(imagem, cor){

    let copo = document.querySelector(".copoverdegrande")
    let circulo = document.querySelector(".circle")

    copo.style.transform = "translateY(-20px) rotate(-5deg)"

    setTimeout(() => {
        copo.src = imagem
        copo.style.transform = "translateY(0) rotate(0)"
    }, 200)

    circulo.style.background = cor
}

