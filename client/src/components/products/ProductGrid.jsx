import { DataGrid } from "@mui/x-data-grid";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";


function ProductGrid({ rows, onEdit, onDelete }) {
    const columns = [
        {
            field: "codigo",
            headerName: "Código",
            flex: 1,
        },
        {
            field: "descripcion",
            headerName: "Descripción",
            flex: 2,
        },
        {
            field: "unidad",
            headerName: "Unidad",
            flex: 1,
        },
        {
            field: "ultimoPrecio",
            headerName: "Último Precio",
            flex: 1,
        },
        {
            field: "activo",
            headerName: "Activo",
            flex: 1,
        },
        {
            field: "acciones",
            headerName: "Acciones",
            sortable: false,
            width: 120,
            renderCell: (params) => (
                <>
                    <IconButton

                        color="primary"

                        onClick={() => {
                            console.log("Fila seleccionada:", params.row);
                            onEdit(params.row);
                        }}
                    >
                        <EditIcon />
                    </IconButton>

                    <IconButton color="error"
                        onClick={() => {
                            onDelete(params.row);
                        }}
                    >


                        <DeleteIcon />

                    </IconButton>
                </>

            ),
        },
    ];

    return (

        <div style={{ height: 400, width: "100%" }}>

            <DataGrid
                rows={rows}
                columns={columns}
                pageSizeOptions={[5, 10]}
                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 5,
                        },
                    },
                }}
            />

        </div>

    );

}

export default ProductGrid;