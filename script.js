// Nom, points nécessaires, prix de vente, prix d'achat, charges, clients par jour
const niveaux = [
    ['Petit stand', 0, 250, 100, 100, 5],
    ['Boutique', 100, 350, 180, 250, 6],
    ['Supermarché', 300, 500, 280, 500, 7],
    ['Entreprise', 650, 750, 450, 900, 8],
    ['Grand commerce', 1200, 1000, 650, 1500, 9]
];

let argent, points, stock, clients, jour, niveau, perdu;
let record = 0;
try { record = Number(localStorage.getItem('mon-commerce-record')) || 0; } catch (e) {}

function element(id) { return document.getElementById(id); }
function commerce() { return niveaux[niveau]; }
function format(nombre) { return nombre.toLocaleString('fr-FR'); }
function message(texte) { element('message').textContent = texte; }

function afficher() {
    const c = commerce();
    const prochain = niveaux[niveau + 1];
    element('niveau').textContent = 'Niveau ' + (niveau + 1) + ' : ' + c[0];
    element('objectif').textContent = prochain ? 'Prochain niveau : ' + prochain[1] + ' points' : 'Niveau maximum ! Bats ton record.';
    element('progression').value = prochain ? 100 * (points - c[1]) / (prochain[1] - c[1]) : 100;
    element('argent').textContent = format(argent);
    element('points').textContent = points;
    element('stock').textContent = stock;
    element('clients').textContent = clients;
    element('jour').textContent = jour;
    element('record').textContent = record;
    element('vendre').textContent = 'Vendre (+ ' + c[2] + ' F)';
    element('acheter').textContent = 'Stock +5 (' + c[3] * 5 + ' F)';
    element('publicite').textContent = 'Publicité (' + c[4] * 2 + ' F)';
    element('charges').textContent = 'Charges du jour : ' + c[4] + ' F';
    element('vendre').disabled = perdu || stock === 0 || clients === 0;
    element('acheter').disabled = perdu || argent < c[3] * 5;
    element('publicite').disabled = perdu || argent < c[4] * 2;
    element('suivant').disabled = perdu;
}

function vendre() {
    if (perdu || stock === 0 || clients === 0) return;
    argent += commerce()[2];
    stock--;
    clients--;
    points += 10 + niveau * 5;
    message('Produit vendu !');
    if (niveaux[niveau + 1] && points >= niveaux[niveau + 1][1]) {
        niveau++;
        message('Nouveau niveau débloqué : ' + commerce()[0] + ' !');
    }
    if (points > record) {
        record = points;
        try { localStorage.setItem('mon-commerce-record', record); } catch (e) {}
    }
    afficher();
}

function acheter() {
    const cout = commerce()[3] * 5;
    if (perdu || argent < cout) return;
    argent -= cout;
    stock += 5;
    message('Tu as acheté 5 produits.');
    afficher();
}

function publicite() {
    const cout = commerce()[4] * 2;
    if (perdu || argent < cout) return;
    argent -= cout;
    clients += 3 + niveau;
    message('De nouveaux clients sont arrivés.');
    afficher();
}

function jourSuivant() {
    if (perdu) return;
    if (argent < commerce()[4]) {
        perdu = true;
        message('Faillite ! Ton score final est de ' + points + ' points.');
    } else {
        argent -= commerce()[4];
        jour++;
        clients = commerce()[5];
        message('Nouveau jour. Les charges ont été payées.');
        if (jour % 4 === 0) {
            clients += 2;
            message('Jour de marché : 2 clients supplémentaires !');
        }
    }
    afficher();
}

function recommencer() {
    argent = 2500;
    points = 0;
    stock = 8;
    clients = 5;
    jour = 1;
    niveau = 0;
    perdu = false;
    message('Tu peux commencer à vendre.');
    afficher();
}

element('vendre').onclick = vendre;
element('acheter').onclick = acheter;
element('publicite').onclick = publicite;
element('suivant').onclick = jourSuivant;
element('recommencer').onclick = recommencer;
recommencer();
