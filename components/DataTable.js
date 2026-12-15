export default function DataTable({ columns, rows }) {
    return <div className="table-wrap">
        <table>
            <thead>
                <tr>{ columns.map(col => <th key={ col } scope="col">{ col }</th>) }</tr>
            </thead>
            <tbody>
                { rows.map((row, i) => <tr key={ i }>
                    { row.map((cell, j) => <td key={ j } data-label={ columns[j] } className={ columns[j] === 'Cost' ? 'num' : (cell ? undefined : 'empty') }>
                        { columns[j] === 'Cost' && /^\d+$/.test(cell) ? Number(cell).toLocaleString('en-US') : (cell || '—') }
                    </td>) }
                </tr>) }
            </tbody>
        </table>
    </div>;
}
