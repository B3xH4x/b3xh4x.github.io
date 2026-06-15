
//Wait untile the DOM is flly loaded to query and modify elements by their ID.
window.onload = function() {
    document.getElementById("run").addEventListener("click", convertHardwareAddresses);
}

window.onload = function() {
    document.getElementById("reset").addEventListener("click", clearTextAreas);
}

function clearTextAreas(){
    document.getElementById("stdout").value = "";
    document.getElementById("stdin").value = "";
}

function convertHardwareAddresses(){
    var stdin = document.getElementById("stdin");
    var lines = stdin.value
        .split(/\r?\n/)                                 //Split textarea value into an array of substrings based on carrige returns '\r' and newlines '\n'.
        .filter(line => line.length > 0)                //Filter out empty lines.
        .map(line => line.trim())                       //Remove whitespace from both ends of each string.
        .map(line => line.toString().toLowerCase())     //Convert each string to lower case.
        .map(line => line.replace(/[^0-9a-f]/g, ''))    //Using RegEx, remove all characters other than 0-9 and a-f in each string.
        .map(line => line.match(/.{1,2}/g).join(":"));  //Split each line into an array of two characters and join them with a colon ':'.
    
    console.log (lines);

    document.getElementById("stdout").value = lines.join("\n");
}
