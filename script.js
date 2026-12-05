function calculer() {

    let C = Number(document.getElementById("capital").value);
    let r = Number(document.getElementById("taux").value);
    let t = Number(document.getElementById("duree").value);

    if (C <= 0 || r < 0 || t <= 0 || !Number.isInteger(t)) {
        document.getElementById("resultat").innerHTML =
            "Veuillez entrer des valeurs valides (durée en années entières).";
        document.getElementById("tableau").innerHTML = "";
        return;
    }

    let I = C * r * t / 100;
    let M = C + I;

   let interetAnnuel = C * r / 100;
let interetTotal = interetAnnuel * t;
let montantFinal = C + interetTotal;

document.getElementById("resultat").innerHTML =
    "Intérêt annuel : " + interetAnnuel.toFixed(2) + " DT<br>" +
    "Intérêt total : " + interetTotal.toFixed(2) + " DT<br>" +
    "Montant final : " + montantFinal.toFixed(2) + " DT";
    dessinerGraphique(C, r, t);
        "Intérêt total : " + I.toFixed(2) + " DT<br>" +
        "Montant final : " + M.toFixed(2) + " DT";

    let html = `
        <h3>Évolution de l'épargne</h3>
        <table>
            <tr>
                <th>Année</th>
                <th>Intérêt annuel (DT)</th>
                <th>Montant total (DT)</th>
            </tr>
    `;

    for (let annee = 1; annee <= t; annee++) {

        let interetAnnuel = C * r / 100;
        let montant = C + interetAnnuel * annee;

        html += `
            <tr>
                <td>${annee}</td>
                <td>${interetAnnuel.toFixed(2)}</td>
                <td>${montant.toFixed(2)}</td>
            </tr>
        `;
    }

    html += "</table>";

    document.getElementById("tableau").innerHTML = html;
}
function dessinerGraphique(C, r, t) {

    let canvas = document.getElementById("graphique");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let max = C + (C * r * t / 100);

    ctx.beginPath();
    ctx.moveTo(50, 20);
    ctx.lineTo(50, 260);
    ctx.lineTo(570, 260);
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = "blue";
    ctx.lineWidth = 3;

    for (let annee = 0; annee <= t; annee++) {

        let montant = C + (C * r / 100) * annee;

        let x = 50 + (520 * annee / t);
        let y = 260 - (220 * montant / max);

        if (annee == 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.stroke();

    ctx.fillStyle = "black";
    ctx.font = "14px Arial";

    for (let annee = 0; annee <= t; annee++) {

        let x = 50 + (520 * annee / t);

        ctx.fillText(annee, x - 5, 280);
    }

    ctx.fillText("Années", 280, 295);
    function reinitialiser() {

    document.getElementById("capital").value = "";
    document.getElementById("taux").value = "";
    document.getElementById("duree").value = "";

    document.getElementById("resultat").innerHTML = "";
    document.getElementById("tableau").innerHTML = "";

    let canvas = document.getElementById("graphique");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
}
function reinitialiser() {

    document.getElementById("capital").value = "";
    document.getElementById("taux").value = "";
    document.getElementById("duree").value = "";

    document.getElementById("resultat").innerHTML = "";
    document.getElementById("tableau").innerHTML = "";

    let canvas = document.getElementById("graphique");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
}