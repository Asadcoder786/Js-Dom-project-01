
var istatus = document.querySelector("h4")
var addFriends = document.querySelector("#add")
var check = 0;
addFriends.addEventListener("click",function(){
   if (check == 0){
 istatus.innerHTML= "Friends"
    istatus.style.color="green"
    addFriends.innerHTML="Remove Friend"
    check = 1
   }else{
    istatus.innerHTML="Stranger"
    istatus.style.color="red"
    addFriends.innerHTML="Add Friend"
    check=0;
   }
   
})


