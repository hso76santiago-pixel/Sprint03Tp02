import { Router } from 'express';
import { body, validationResult } from 'express-validator';

const router = Router();

// Ruta de registro de usuario con validaciones
router.post(
    '/register',
    [
        
        body('nombreSuperheroe')
            .trim() // Elimina espacios al inicio y al final
            .isLength({ min: 3 })
            .isLength({ max: 60 })
            .withMessage('nombre es menor a 3 y mayor a 60 caracteres'),

        body('edad')
            .notEmpty().withMessage("La edad es requerida")
            .notEmpty().withMessage('La edad no puede estar vacía')
            .trim() // Elimina espacios en blanco
            .isInt({ min: 0 }).withMessage('La edad debe ser un número positivo (mínimo 0)')
            .toInt(), // Convierte el valor a un número entero

        // Validación para el array "poderes"
     

      body("poder")
            .isArray().withMessage("Los poderes deben ser un array")
            .isLength({ min: 1 }).withMessage("Los poderes deben tener al menos un elemento"),
          

            // body("poderes.*") se refiere a cada elemento individualmente
      body("poder.*")
          .trim()
          .notEmpty().withMessage("Cada poder es requerido")
          .isString().withMessage("Cada poder debe ser un string")
          .isLength({ min: 3 }).withMessage("Cada poder debe tener al menos 3 caracteres")
          .isLength({ max: 60 }).withMessage("Cada poder no puede superar los 60 caracteres"),

  // Middleware final que revisa si hubo errores de validación
  
    ],

    // Middleware final que revisa si hubo errores de validación

    (req, res) => {
        const errors = validationResult(req);
        
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        res.send('Usuario Registrado Exitosamente');
    }
);

export default router;