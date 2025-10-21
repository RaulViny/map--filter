const students = [
    {name:"Leo", testeGrade: 8},
    {name:"Maria", testeGrade: 9},
    {name:"João", testeGrade: 7},
    {name:"Ana", testeGrade: 10},
    {name:"Carlos", testeGrade: 5},
    {name:"Paula", testeGrade: 9},
];

const studentStatus = students.map(user => {
    return {
        name: user.name,
        testeGrade: user.testeGrade,
        status: user.testeGrade > 7 ? "Você foi aprovado" : "Você pode melhorar"
    };
});

console.log(studentStatus);
