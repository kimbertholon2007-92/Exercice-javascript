let combattant_1 = {
    nom: "Mr. Bagarre",
    pointDeVie: 755,
    attaque: 74,
    precision: 0.68
}

let combattant_2 = {
    nom: "El Diablo",
    pointDeVie: 820,
    attaque: 82,
    precision: 0.57
}

function combat(comb1, comb2) {
    while (comb1.pointDeVie > 0 && comb2.pointDeVie > 0) {
        if (Math.random() < comb1.precision) {
            comb2.pointDeVie -= comb1.attaque
            console.log("L'attaque de", comb1.nom, "fait mouche,", comb2.nom, "a", comb2.pointDeVie, "PV")
        }
        if (Math.random() < comb2.precision) {
            comb1.pointDeVie -= comb2.attaque
            console.log("L'attaque de", comb2.nom, "fait mouche,", comb1.nom, "a", comb1.pointDeVie, "PV")
        }

    }
    if (comb1.pv < 0) {
        console.log(comb1.nom, "est mort,", comb2.nom, "est vainqueur")
    }
    else {
        console.log(comb2.nom, "est mort,", comb1.nom, "est vainqueur")
    }
}

combat(combattant_1, combattant_2)