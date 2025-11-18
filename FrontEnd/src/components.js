function ListClinics(props){

  const [datos, setDatos] = React.useState([]);

  React.useEffect(()=>{
    ClinicService.getAll().then(r=>{
      setDatos(r.data);
    });
  }, []);

  return React.createElement("div", null,
     React.createElement("h2", null, "Listado"),
     React.createElement("button", { onClick: ()=>props.navigate("/create") }, "Agregar"),
     React.createElement("table", null,
       React.createElement("tbody", null,
         datos.map(e =>
           React.createElement("tr", { key:e.id },
             React.createElement("td", null, e.nombre),
             React.createElement("td", null, e.telefono),
             React.createElement("td", null,
               React.createElement("button", {
                 onClick: ()=>ClinicService.delete(e.id).then(()=>location.reload())
               }, "borrar")
             )
           )
         )
       )
     )
  );
}

function CreateClinic(props){

  const [form, setF] = React.useState({
    nombre:"",
    direccion:"",
    telefono:"",
    email:"",
    especialidades:""
  });

  function camb(e){
    form[e.target.name] = e.target.value;
    setF({...form});
  }

  function enviar(e){
    e.preventDefault();
    ClinicService.create(form).then(()=>{
      alert("creado");
      props.navigate("/");
    });
  }

  return React.createElement("div", null,
    React.createElement("h3", null, "Nueva"),
    React.createElement("form", { onSubmit: enviar },
      Object.keys(form).map(k =>
        React.createElement("input", {
          placeholder:k,
          name:k, value:form[k],
          onChange:camb
        })
      ),
      React.createElement("button", {type:"submit"}, "guardar")
    )
  );
}
