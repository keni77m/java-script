import express from "express"
let app = express()
app.use(express.urlencoded({extended: true}))
 async function homepage(request,response)
 {
    if (request.method == "POST")
    {
        console.log("someone pressed the button")
        console.log(request.body)
        let link = "https://api.weatherapi.com/v1/current.json?key=bd26d67b26574a89812133340252502&q="+request.body.city+"&aqi=no"
        let result=await fetch(link)
        let weatherinfo= await result.json()
        console.log(weatherinfo)
        //todo:show it to the ui
        response.send(`<head>
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
    rel="stylesheet"
    integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
    crossorigin="anonymous"
  />
</head>
<body class="d-flex flex-column align-items-center">
  <div class ="shadow-lg m-5 p-5 bg-dark rounded-5  d-flex flex-column align-items-center">
     <h1 class="text-light"> ${weatherinfo.location.name}</h1>
            <h2 class= "text-light">${weatherinfo.current.temp_c}<sup> oc </sup></h2>
            <p class="text-light"> ${weatherinfo.current.condition.text}</p>
            <p class="text-light"> ${weatherinfo.location.localtime}</p>
  </div>
</body>

            
            `)
    }
    response.send(`
       <head>
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
    rel="stylesheet"
    integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
    crossorigin="anonymous"
  />
</head>
<body class="d-flex flex-column align-items-center">
  <div class ="shadow-lg m-5 p-5 bg-dark rounded-5  d-flex flex-column align-items-center">
    <h1 class="text-light">welcome to my homepage</h1>
    <p class="text-light">time weather in diffrent cities</p>
    <br />
    <form method="post">
      <input name="city" placeholder="enter city name" />
      <br />
      <button class="bg-info">check weather</button>
    </form>
  </div>
</body> 
        `)
            
 }
function weatherpage(request,response)
{
    response.send("<h2> you can search more city weather,</h2>")
}
app.get("/weatherpage",weatherpage)
app.get("/homepage",homepage)
app.post("/homepage",homepage)
app.listen(3000)
67