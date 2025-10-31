const display=document.getElementById("result");

    function addToDisplay(input){
    display.value += input;
    }

    function calculate(){
        try{
            display.value= eval(display.value);
        }
        catch(error){
            display.value="Error";
        }
    }

    function clear1(){
        display.value= "";
    }
    