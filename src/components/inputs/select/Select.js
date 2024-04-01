import './inputSelect.scss';

import Select from 'react-select'




const InputSelect = ({options, onChange, value, name}) => {
    return <Select 
                name={name} 
                placeholder='Соц. сеть' 
                onChange={onChange} 
                isSearchable={false} 
                value={value} 
                className='input-select-container' 
                classNamePrefix='input-select' 
                options={options} 
            />;
};

export default InputSelect;