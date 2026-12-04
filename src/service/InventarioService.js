import { Router } from "express";
const inventarioRouter = Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let idInventario = 3;

inventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});

inventarioRouter.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        res.status(400).json({ error: "Debes colocar un valor valido de tipo numero" });
        return;
    }

    const objeto = inventario.find(objeto => objeto.id === id);
    if (!objeto) {
        res.status(404).json({ error: "Objeto no encontrado" });
        return;
    }

    res.status(200).json(objeto);
});

inventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    if (!nombre || nombre.trim() === "") {
        res.status(400).json({ error: "El nombre es obligatorio" });
        return;
    }

    if (typeof cantidad !== "number" || cantidad <= 0) {
        res.status(400).json({ error: "La cantidad debe ser un numero mayor a 0" });
        return;
    }

    if (typeof valor !== "number" || valor < 0) {
        res.status(400).json({ error: "El valor debe ser un numero y no puede ser negativo" });
        return;
    }

    if (tipo !== "ARMA" && tipo !== "ARMADURA" && tipo !== "CONSUMIBLE") {
        res.status(400).json({ error: "Tipo no valido (ARMA, ARMADURA, CONSUMIBLE)" });
        return;
    }

    idInventario++;

    let nuevoObjeto = {
        id: idInventario,
        nombre: nombre,
        tipo: tipo,
        cantidad: cantidad,
        valor: valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});

inventarioRouter.patch("/:id/usar", (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        res.status(400).json({ error: "Debes colocar un valor valido de tipo numero" });
        return;
    }

    const indice = inventario.findIndex(objeto => objeto.id === id);
    if (indice === -1) {
        res.status(404).json({ error: "Objeto no encontrado" });
        return;
    }

    const objeto = inventario[indice];

    if (objeto.cantidad <= 0) {
        res.status(400).json({ error: "No se puede utilizar un objeto con cantidad igual a cero" });
        return;
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        res.status(200).json({
            mensaje: `Usaste ${objeto.nombre} y se agotó, fue eliminado del inventario`
        });
        return;
    }

    res.status(200).json({
        mensaje: `Usaste ${objeto.nombre}`,
        objeto: objeto
    });
});

export default inventarioRouter;