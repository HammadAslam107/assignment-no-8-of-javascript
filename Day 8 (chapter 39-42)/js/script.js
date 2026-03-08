// clear Output//
document.getElementById("clear-output").onclick = function(){
    document.getElementById("card-5").innerHTML = "";

}

// If Else//
document.getElementById("IfElse").onclick= function(){
    var now = new Date();
    console.log('now',now)
    var today = now.getDay();
    console.log('today',today)

    if(today === 0){
        alert("its sunday");
    }
       else if(today === 1){
        alert("its Monday");
    }
        else if(today === 2){
        alert("its Tuesday");
    }
        else if(today === 3){
        alert("its Wednesday");
    }
        else if(today === 4){
        alert("its Thursday");
    }
        else if(today === 5){
        alert("its Friday");
    }
        else if(today === 6){
        alert("its Saturday");
    }
    else{
        alert("its some other day");
    }
}

// Switch//
document.getElementById("Switch").onclick= function(){
    var now = new Date();
    console.log('now',now)
    var today = now.getDay();
    console.log('today',today)


    switch(today){
        case 0:
            alert("Its sunday");
            break;
            
        case 1:
            alert("Its monday");
            break;
            
        case 2:
            alert("Its tuesday");
            break;
            
        case 3:
            alert("Its wednesady");
            break;
            
        case 4:
            alert("Its thursday");
            break;

        case 5:
            alert("Its friday");
            break;
        case 6:
            alert("Its saturday");
            break;
    
        default:
            alert("its some other day");
    }
}

// Keep Asking the name//
document.getElementById("KeepAskingthename").onclick= function(){
    do{
        var name = prompt("please enter the name?")

     }while(name === null && name === "");

      let html = '<span>' + name +'</span>';
      document.getElementById("card-5").innerHTML = html;
      
}

