function Datos(){
    let Informacion = [
        {
            nombre:"Maria",
            edad:18,
            curp:"CAOG070510MTCMRDA9"
        },
        {
            nombre:"Luis",
            edad:18,
            curp:"GAML070814HTCRNSA3"
        },
        {
            nombre:"Isai",
            edad:18,
            curp:"CAHI071109HTCDVSA1"
        },
    ]
    Informacion.map((info)=>{console.log(`El nombre es ${info.nombre} y la edad es ${info.edad}`)
}
)}
Datos(); 
