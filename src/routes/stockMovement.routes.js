const express = require('express');
const router = express.Router();
const stockMovementController = require('../controllers/stockMovement.controller');


/**
 * @swagger
 * tags:
 *   name: Stock Movements
 *   description: Gestion des mouvements de stock (entrées, sorties, ajustements)
 */

/**
 * @swagger
 * /api/stock-movements:
 *   post:
 *     summary: Créer un nouveau mouvement de stock
 *     tags: [Stock Movements]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product
 *               - type
 *               - quantity
 *             properties:
 *               product:
 *                 type: string
 *                 description: ID du produit
 *                 example: 507f1f77bcf86cd799439011
 *               type:
 *                 type: string
 *                 enum: [entry, exit, adjustment]
 *                 description: Type de mouvement (entry=entrée, exit=sortie, adjustment=ajustement)
 *                 example: entry
 *               quantity:
 *                 type: number
 *                 description: Quantité du mouvement (positive pour entry, négative possible pour adjustment)
 *                 example: 50
 *               reason:
 *                 type: string
 *                 description: Raison du mouvement
 *                 example: Nouvelle livraison fournisseur
 *               reference:
 *                 type: string
 *                 description: Référence du document (bon de livraison, facture, etc.)
 *                 example: BL-2024-001
 *     responses:
 *       201:
 *         description: Mouvement de stock créé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Mouvement de stock créé avec succès
 *                 stockMovement:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: 507f1f77bcf86cd799439011
 *                     product:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         name:
 *                           type: string
 *                           example: Laptop Dell XPS 15
 *                     type:
 *                       type: string
 *                       example: entry
 *                     quantity:
 *                       type: number
 *                       example: 50
 *                     reason:
 *                       type: string
 *                       example: Nouvelle livraison fournisseur
 *                     reference:
 *                       type: string
 *                       example: BL-2024-001
 *                     user:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         username:
 *                           type: string
 *                           example: admin
 *                     previousStock:
 *                       type: number
 *                       example: 100
 *                     newStock:
 *                       type: number
 *                       example: 150
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Données invalides ou stock insuffisant
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Stock insuffisant pour effectuer cette sortie
 *       401:
 *         description: Non autorisé - Token manquant ou invalide
 *       404:
 *         description: Produit non trouvé
 *       500:
 *         description: Erreur serveur
 */
router.post('/', stockMovementController.createStockMovement);

/**
 * @swagger
 * /api/stock-movements:
 *   get:
 *     summary: Récupérer tous les mouvements de stock
 *     tags: [Stock Movements]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: product
 *         schema:
 *           type: string
 *         description: Filtrer par ID de produit
 *         example: 507f1f77bcf86cd799439011
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [entry, exit, adjustment]
 *         description: Filtrer par type de mouvement
 *         example: entry
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Date de début (format YYYY-MM-DD)
 *         example: 2024-01-01
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Date de fin (format YYYY-MM-DD)
 *         example: 2024-12-31
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Numéro de page pour la pagination
 *         example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *         description: Nombre d'éléments par page
 *         example: 50
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           default: createdAt
 *         description: Champ de tri
 *         example: createdAt
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *         description: Ordre de tri
 *         example: desc
 *     responses:
 *       200:
 *         description: Liste des mouvements de stock récupérée avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 stockMovements:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 507f1f77bcf86cd799439011
 *                       product:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                           name:
 *                             type: string
 *                             example: Laptop Dell XPS 15
 *                           sku:
 *                             type: string
 *                             example: DELL-XPS15-001
 *                       type:
 *                         type: string
 *                         enum: [entry, exit, adjustment]
 *                         example: entry
 *                       quantity:
 *                         type: number
 *                         example: 50
 *                       reason:
 *                         type: string
 *                         example: Nouvelle livraison fournisseur
 *                       reference:
 *                         type: string
 *                         example: BL-2024-001
 *                       user:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                           username:
 *                             type: string
 *                             example: admin
 *                       previousStock:
 *                         type: number
 *                         example: 100
 *                       newStock:
 *                         type: number
 *                         example: 150
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     currentPage:
 *                       type: integer
 *                       example: 1
 *                     totalPages:
 *                       type: integer
 *                       example: 5
 *                     totalItems:
 *                       type: integer
 *                       example: 248
 *                     itemsPerPage:
 *                       type: integer
 *                       example: 50
 *       401:
 *         description: Non autorisé - Token manquant ou invalide
 *       500:
 *         description: Erreur serveur
 */
router.get('/', stockMovementController.getAllStockMovements);


module.exports = router;