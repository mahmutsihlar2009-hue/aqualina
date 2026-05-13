

function mesajGoster(){

    alert("Deniz ürünleri hakkında bilgi almaya hoş geldiniz!");

}




setTimeout(function(){

    document.getElementById("reklamKutusu").style.display = "block";

},5000);




document.getElementById("kapatBtn").addEventListener("click", function(){

    document.getElementById("reklamKutusu").style.display = "none";

});



window.onload = function(){

    console.log("Deniz Dünyası sitesine hoş geldiniz.");

};