//Decrease button
document.getElementById("decrease")
.addEventListener("click",
    function(){
        const countvalue=document.getElementById('countvalue').innerText;
        const ConvertedCountvalue=parseInt(countvalue);
        const newCountvalue=ConvertedCountvalue-1;
        //console.log(newCountvalue);
        document.getElementById("countvalue").innerText=newCountvalue;
    }

)

//Increase button 
document.getElementById('increase')
.addEventListener('click',
    function(){
        const countvalue= document.getElementById('countvalue').innerText;
        const convertedCountvalue=parseInt(countvalue);
        const newCountValue=convertedCountvalue+1;
        //console.log(newCountValue);
        document.getElementById('countvalue').innerText=newCountValue;
        
    }
)

//Reset button
document.getElementById("reset")
.addEventListener('click',
    function(){
        document.getElementById('countvalue').innerText=0;

    }
)




