const { BrowserRouter, Routes, Route, useNavigate } = ReactRouterDOM;

function App(){

  const nav = useNavigate();

  return React.createElement("div", {style:{padding:"20px"}},
     React.createElement("h1", null, "Clinicas APP"),
     React.createElement(Routes, null,
        React.createElement(Route, { path:"/", element:React.createElement(ListClinics,{navigate:nav}) }),
        React.createElement(Route, { path:"/create", element:React.createElement(CreateClinic,{navigate:nav}) })
     )
  );
}

ReactDOM.render(
  React.createElement(BrowserRouter, null, React.createElement(App)),
  document.getElementById("root")
);
