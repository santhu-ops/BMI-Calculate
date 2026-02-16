function Calculatebmi(){

let wegithinput=prompt("Enter your wegith :")
let hegithinput=prompt("Enter your Hegith :")

let wegiht=parseFloat(wegithinput)
let hegithcm=parseFloat(hegithinput)

let hegith=hegithcm / 100;

let bmi=wegiht / (hegith*hegith)

document.getElementById("result").innerText=`Your BMI is:${bmi.toFixed(2)}`

}



