//CONECTAR COM A API DO DOLAR SIMULANDO UM 
fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL").then(resposta=>{
    return resposta.json()
}).then(economia =>{
    console.log(economia)
       document.getElementById('valorDolar').innerHTML = "R$"+ economia.USDBRL.bid
})
