import './authInput.scss';


const AuthInput = ({placeholder, style, onChange, onBlur, type, name, id, value, className}) => {
    return <input 
                className={`auth-input ${className ?? ''}`}
                placeholder={placeholder} 
                onBlur={onBlur}
                name={name}
                type={type}
                id={id}
                value={value} 
                style={style} 
                onChange={onChange}
            />;
};

export default AuthInput;