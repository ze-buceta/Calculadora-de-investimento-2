
document.getElementById("Calcular").addEventListener("click", calcular);

function calcular(){
    const nome = document.getElementById("Nome").value;
    const nota1 = document.getElementById("Um").value;
    const nota2 = document.getElementById("Dois").value;

    let media = (parseFloat(nota1) + parseFloat(nota2)) / 2;

    if (media >= 7){
        document.getElementById("linha").innerHTML = `Meus parabéns ${nome},Voce foi aprovado com a média ${media}`;
    }
    else if (media >= 5){
        document.getElementById("linha").innerHTML =`Ola ${nome},Infelismente voce tomou no cu sua media foi de ${media}`;
    }
    else if (media <= 5){
        document.getElementById("linha").innerHTML = `Prepare a Bunda que O aluno ${nome} foi reprovado com a média ${media}`;
      
    }
}