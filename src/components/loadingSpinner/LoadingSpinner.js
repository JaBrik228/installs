import { useEffect } from 'react';
import './loadingSpinner.scss';

const LoadingSpinner = () => {
    useEffect(() => {
        const body = document.body;

        body.classList.add('no-scroll');

        return () => {
            body.classList.remove('no-scroll');
        }
    }, []);

    return (
        <>
            <div className='loader-bg'>
                <div className='loader-wrapper'>
                    <span className="loader"/>
                </div>
            </div>
        </>
        
    )
};

export default LoadingSpinner;