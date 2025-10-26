let $ =document

let aotocompeletwrapper = $.querySelector(".search-input")
let searchinputelem=$.querySelector("input")
let autocompeletbox=$.querySelector(".autocom-box")


searchinputelem.addEventListener("keyup",function(){

    let searchvalue=searchinputelem.value;
    
    let filteredwors= suggestions.filter(function(word){

            return word.toLowerCase().startsWith(searchvalue.toLowerCase())

    })

    sugetionword(filteredwors)


    if(searchvalue){
        aotocompeletwrapper.classList.add('active')
       
    }
    else{
        aotocompeletwrapper.classList.remove('active')
    }

})
function sugetionword(WordArrey){
let listWordAdrrey=WordArrey.map(function(words){
    return "<li>"+words+"</li>"
})
let customarrey

if(!listWordAdrrey.length){
     customarrey="<li>"+searchinputelem.value+"</li>"
}else{
      customarrey=listWordAdrrey.join("")
}
 autocompeletbox.innerHTML=customarrey

 select()
}
function select(){

    let allitems=autocompeletbox.querySelectorAll("li")


    allitems.forEach(function(worditem){
        worditem.addEventListener("click",function(event){
            searchinputelem.value=event.target.textContent
            
  aotocompeletwrapper.classList.remove('active')

        })
        console.log(worditem);
        
    })

}