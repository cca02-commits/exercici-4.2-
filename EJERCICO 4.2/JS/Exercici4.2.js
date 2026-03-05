function NOTA () {

        let n = document.getElementById("numero").value;

        if(n<0) {
            document.getElementById("output").innerHTML = "NEGATIVO";

        }
        
        else if (0<n<10){
            document.getElementById("output").innerHTML = "CORRECT0"
        }

        else{

              document.getElementById("output").innerHTML = "TE HAS PASADO"

        }

}