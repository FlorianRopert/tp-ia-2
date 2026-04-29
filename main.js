//EXO 1 --------------------------------------------------------------------------------------------
document.body.innerHTML = '';

var maVariableGlobal = 2;
let maVariableLocal = 3;
const MACONSTANTE = "coucou";

const div1 = document.createElement('div');
div1.textContent = 'exo1';
document.body.appendChild(div1);

const div2 = document.createElement('div');
div2.textContent = 'maVariableGlobal = ' + maVariableGlobal;
document.body.appendChild(div2);

const div3 = document.createElement('div');
div3.textContent = 'MACONSTANTE = ' + MACONSTANTE;
document.body.appendChild(div3);

const div4 = document.createElement('div');
div4.textContent = 'maVariableLocal = ' + maVariableLocal;
document.body.appendChild(div4);


//EXO 2 --------------------------------------------------------------------------------------------

const input1 = document.createElement('input');
const input2 = document.createElement('input');
const bouton = document.createElement('button');
const resultat = document.createElement('p'); 
bouton.textContent = 'Calculer';
input1.placeholder = 'Nombre 1';
input2.placeholder = 'Nombre 2';
document.body.append(input1, input2, bouton, resultat);
bouton.onclick = () => {
    const somme = Number(input1.value) + Number(input2.value);
    resultat.textContent = `Résultat : ${somme}`;
};