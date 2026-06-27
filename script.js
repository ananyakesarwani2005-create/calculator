const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        let value = button.innerText;

        if(value === "C"){
            expression = "";
            display.value = "";
        }

        else if(value === "←"){
            expression = expression.slice(0,-1);
            display.value = expression;
        }

        else if(value === "="){

            if(expression === ""){
                display.value = "";
            }
            else{
                try{
                    display.value = eval(expression);
                    expression = display.value;
                }
                catch{
                    display.value = "Error";
                    expression = "";
                }
            }
        }

        else{

            if(value === "%"){
                expression += "/100";
            }
            else{
                expression += value;
            }

            display.value = expression;
        }

    });

});