import MainButton from "../buttons/mainButton/MainButton";
import Paper from "../paper/Paper"



const PromotionCard = ({title, descr, buttonText}) => {
    return (
        <Paper style={{
            gridRow: 'span 2'
        }} outlined>
            <div className="main__item-text">
                <h3>{title}</h3>
                <p>{descr}</p>
            </div>
            <MainButton style={{
                position: 'absolute',
                bottom: '37px',
                right: '47px'
            }} isSelected>{buttonText}</MainButton>
        </Paper>
    );
};

export default PromotionCard;