function calculate(){

    let r = Number(document.getElementById("radius").value);

    let pi = 3.142;

    let circumference = 2 * pi * r;
    let area = pi * r * r;

    document.getElementById("result1").innerText =
    "Circumference: " + circumference.toFixed(2);

    document.getElementById("result2").innerText =
    "Area: " + area.toFixed(2);
}