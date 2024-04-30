import { useRef } from "react";
import MainButton from "../mainButton/MainButton";

const UploadFileButton = ({ onFileChange, name, children }) => {
    const handleFileChange = (e) => {
        const file = e.target.files[0];

        onFileChange(file);
    };

    const inputRef = useRef(null);

    return (
        <>
            <input
                ref={inputRef}
                type="file"
                name={name}
                accept=".exe"
                hidden
                onChange={handleFileChange}
            />
            <MainButton onClick={() => inputRef.current.click()} color="dark">
                {children}
            </MainButton>
        </>
    );
};

export default UploadFileButton;
