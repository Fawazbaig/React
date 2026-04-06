//Js
// const heading = document.createElement("h1");
// heading.innerHTML= "Hello from javascript";
// const root = document.getElementById("root");
// root.appendChild(heading);
   
// react 

const parent = React.createElement(
    "div",
    {id:"parent"},
    [
        React.createElement(
        "div",
        {id:"child"},
        [
            React.createElement("h1",{id:"heading"},"hi inner H1"),
            React.createElement("h2",{id:"heading"},"hi inner H2"),
        ]
    ),
    React.createElement(
        "div",
        {id:"child2"},
        [
            React.createElement("h1",{id:"heading"},"hi 2 inner H1"),
            React.createElement("h2",{id:"heading"},"hi 2 inner H2"),
        ]
    )
    ]
);
console.log(parent);

const heading = React.createElement
        ("h1",
            {id:"heading"},
            "Hello react");
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(parent);