import './authLabel.scss';


const AuthLabel = ({icon, children}) => {
    return (
        <div className="auth-label">
            {icon ? (
                <div className="auth-label-icon">
                    {icon}
                </div>
            ) : null}
            {children}
        </div>
    );
};

export default AuthLabel;