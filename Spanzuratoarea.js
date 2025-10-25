<!DOCTYPE html>
<html>
<head>
<title>Spanzuratoarea</title>
<script>

    var alegeCuvant = function() {
    var cuvinte = ["piersica", "maimuta", "clatita", "cascada", "soarece"];
    var index = Math.floor(Math.random() * cuvinte.length);
    return cuvinte[index];
}

    var setupVectorRaspuns = function(cuvant) {
    var vector = [];
    for (var i = 0; i < cuvant.length; i++) {
    vector[i] = "_";
}
    return vector;
}

    var arataProgresJucator = function(vectorRaspuns) {
    alert("Progres: " + vectorRaspuns.join(" "));
}

    var getLitera = function() {
    var litera = prompt("Introdu litera:");
    if (litera === null) return null;
    litera = litera.toLowerCase();
    if (litera.length !== 1) {
    alert("Introdu o singura litera");
    return "";
}
    return litera;
}

    var updateJoc = function(litera, cuvant, vectorRaspuns) {
    var aparitii = 0;
    for (var i = 0; i < cuvant.length; i++) {
    if (cuvant[i] === litera && vectorRaspuns[i] === "_") {
    vectorRaspuns[i] = litera;
    aparitii++;
}
}
    return aparitii;
}

    var arataRaspunsFinal = function(vectorRaspuns, cuvant) {
    alert("Cuvantul era: " + cuvant);
    alert("Felicitari! Ai ghicit cuvantul!");
}

    var jocSpanzuratoarea = function() {
    var cuvant = alegeCuvant();
    var vectorRaspuns = setupVectorRaspuns(cuvant);
    var litereRamase = cuvant.length;

    while (litereRamase > 0) {
    arataProgresJucator(vectorRaspuns);
    var litera = getLitera();

    if (litera === null) {
    alert("Ai iesit din joc.");
    break;
}

    if (litera === "") continue;

    var gasite = updateJoc(litera, cuvant, vectorRaspuns);
    litereRamase -= gasite;
}

    if (litereRamase === 0) {
    arataRaspunsFinal(vectorRaspuns, cuvant);
}
}
</script>
</head>
<body>
<h2>Jocul Spanzuratoarea</h2>
<button onclick="jocSpanzuratoarea()">Incepe jocul</button>
</body>
</html>
 