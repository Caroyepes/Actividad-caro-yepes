import connection from "../../lib/db.js";

/*crear una funcion --> crear datos */

export const crearDatos = (req, res, next) => {
    console.log ("He ingresado a la funcion crearDatos!");

    res
        .status(203)
        .json({message: req.body.nombre});
    return;

};

export const consultarDatos = (req, res, next) => {
    console.log("He ingresado a la funcion consultarDatos!");
};

export const eliminarDatos = (req, res, next) => {
    console.log("He ingresado a la funcion eliminarDatos!");
};

export const actualizarDatos = (req, res, next) => {
    console.log("He ingresado a la funcion actualizarDatos!");
};