// 🐾 PetCard Component - Shows pet information with props

interface PetCardProps {
    name: string;
    type: string;
    demo: string;
}

function Pet({ name, type, demo }: PetCardProps) {
    return (
        <div style={{
            margin: '10px',
            padding: '15px',
            border: '2px solid #98fb98',
            borderRadius: '10px',
            backgroundColor: '#f0fff0',
            color: '#000'
        }}>
            <h3>🐾 Meet {name}!</h3>
            <p>I'm a {type}</p>
            <p>I look like this {demo}! </p>
        </div>
    )
}

export default Pet