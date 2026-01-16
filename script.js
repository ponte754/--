function removetwoZeros(){
    let value = document.getElementById("num").value;

    if(value === ""){
      document.getElementById("result").innerText = 0; return;
    }

    let result = Math.floor(value / 100);

    document.getElementById("result").innerText = result;
}
//end//

function addtwoZeros(){
    let value = document.getElementById("num").value;

    if(value === "") return;

    document.getElementById("result").innerText = value * 100;
}