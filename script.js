alert("Olá Turma");
console.log("Mensagem que cai ser exibida no console.");
var resposta = prompt("Informe seu nome:");
console.log(resposta);

const aulasTotais = Number(prompt("Digite a quantidade de aulas totais no semestre:"));
const numeroDeFaltas = Number(prompt("Digite o número de faltas do aluno:"));

const nota1 = Number(prompt("Digite a primeira nota:"));
const nota2 = Number(prompt("Digite a segunda nota:"));

const media = (nota1 + nota2) / 2;

const percentualPresenca = ((aulasTotais - numeroDeFaltas) / aulasTotais) * 100;
const percentualFaltas = (numeroDeFaltas / aulasTotais) * 100;

let statusAluno;

if (percentualPresenca < 75) {
    console.log(`Frequência de ${percentualPresenca.toFixed(2)}%. O aluno está reprovado por falta.`);
    statusAluno = "Reprovado por Falta";
} else {
    if (media >= 7) {
        console.log(`Sua média é ${media}. O aluno está aprovado.`);
        statusAluno = "Aprovado por Média";
    } else if (media >= 5 && media < 7) {
        const notaRecuperacao = Number(prompt("Sua média é menor que 7. Digite a nota da recuperação:"));
        const mediaRecuperacao = (media + notaRecuperacao) / 2;

        if (mediaRecuperacao >= 5) {
            console.log(`Sua média final é ${mediaRecuperacao}. O aluno está aprovado após a recuperação.`);
            statusAluno = "Aprovado após Recuperação";
        } else {
            console.log(`Sua média final é ${mediaRecuperacao}. O aluno está reprovado.`);
            statusAluno = "Reprovado";
        }
    } else {
        console.log(`Sua média é ${media}. O aluno está reprovado.`);
        statusAluno = "Reprovado";
    }
}

console.log(`
--- Resumo Final ---
Aulas totais: ${aulasTotais}
Faltas: ${numeroDeFaltas}
Percentual de Faltas: ${percentualFaltas.toFixed(2)}%
Notas: ${nota1.toFixed(2)} e ${nota2.toFixed(2)}
Status Final: ${statusAluno}
-----------------------------------------
`);