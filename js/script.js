function Enviar() {
    alert("Mensaje Enviado")
}
const corte=['barberia1.png','barberia2.png','barberia3.png','barberia4.png','barberia5.png']
let indice=0

const siguiente=document.getElementById('siguiente')
const anterior=document.getElementById('anterior')
const foto=document.getElementById('foto')

function mostrar(){ 
    foto.src="img/"+corte[indice]
}
siguiente.addEventListener('click',function(){
    indice++
    if(indice==corte.length){
        indice=0
    }
    mostrar()
})
anterior.addEventListener('click',function(){
    indice--
    if(indice<0){
        indice=corte.length-1
    }
    mostrar()
})
mostrar()
