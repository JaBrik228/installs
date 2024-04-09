import "./inputSelect.scss";

import Select from "react-select";

const InputSelect = ({ options, onChange, value, name, placeholder }) => {
    return (
        <Select
            name={name}
            placeholder={placeholder}
            onChange={onChange}
            isSearchable={false}
            value={value}
            className="input-select-container"
            classNamePrefix="input-select"
            options={options}
        />
    );
};

export default InputSelect;
