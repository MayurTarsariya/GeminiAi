export const Card = ({ text, img }) => {
    return (
        <div className="card">
            <p>{text}</p>
            {img}
        </div>
    )
}