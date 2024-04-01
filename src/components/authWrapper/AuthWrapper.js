import './authWrapper.scss';

import Paper from "../paper/Paper"
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router';


const AuthWrapper = ({title, children}) => {
    const {isAuth} = useSelector(state => state.auth);

    return (
        <>
            {!isAuth ? (
                <Paper className={'auth-paper'}>
                    <div className='auth-paper-title'>{title}</div>
                    {children}
                </Paper>
            ) : <Navigate to='/home'/>}   
        </>
        
    );
};

export default AuthWrapper;