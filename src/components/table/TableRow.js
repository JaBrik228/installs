import "./table.scss";

const TableRow = ({ size, children }) => {
    const rowSize = size ? `main-table__row-${size}` : "";

    return <tr className={`main-table__row ${rowSize}`}>{children}</tr>;
};

export default TableRow;
