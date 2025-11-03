interface PetCardProps {
    name: string;
    type: string;
    demo: string;
}

function Pets({ name, type, demo }: PetCardProps) {
    // Define the style object within the component file
    const petItemStyle = {
        border: '2px solid blue', // for the grids
        padding: '15px',
        borderRadius: '8px',
        backgroundColor: '#ffffff', 
        textAlign: 'center'
    };

    return (
        // Apply the style to the main container div
        <div style={petItemStyle}>
            <h3>Meet {name}</h3>
            <p>I'm a {type}</p>
            <p>I look like this {demo} </p>
        </div>
    );
}

export default Pets;























// interface PetCardProps {
//     name: string;
//     type: string;
//     demo: string;
// }


// function Pets({ name, type, demo }: PetCardProps) {

    
//     return (
//         <div >
            
//             <h3>Meet {name}</h3>
//             <p>I'm a {type}</p>
//             <p>I look like this {demo} </p>
//         </div>
//     )
// }

// export default Pets


