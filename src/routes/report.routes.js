const express = require('express');
const router = express.Router();
const reportController = require('../controllers/report.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');


/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Rapports et statistiques de stock (Admin/Staff uniquement)
 */

/**
 * @swagger
 * /api/reports/stock-per-product:
 *   get:
 *     summary: Obtenir le stock total par produit
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     description: Récupère le stock total pour chaque produit (Accès Admin/Staff uniquement)
 *     responses:
 *       200:
 *         description: Stock par produit récupéré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 products:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 507f1f77bcf86cd799439011
 *                       name:
 *                         type: string
 *                         example: Laptop Dell XPS 15
 *                       sku:
 *                         type: string
 *                         example: DELL-XPS15-001
 *                       totalStock:
 *                         type: number
 *                         example: 150
 *                       category:
 *                         type: string
 *                         example: Électronique
 *       401:
 *         description: Non autorisé - Token manquant ou invalide
 *       403:
 *         description: Accès refusé - Rôle insuffisant
 *       500:
 *         description: Erreur serveur
 */
router.get('/stock-per-product', protect, authorize('admin', 'staff'),
  reportController.totalStockPerProduct);

/**
 * @swagger
 * /api/reports/stock-per-category:
 *   get:
 *     summary: Obtenir le stock total par catégorie
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     description: Récupère le stock total regroupé par catégorie (Accès Admin/Staff uniquement)
 *     responses:
 *       200:
 *         description: Stock par catégorie récupéré avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 categories:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 507f1f77bcf86cd799439011
 *                       categoryName:
 *                         type: string
 *                         example: Électronique
 *                       totalStock:
 *                         type: number
 *                         example: 450
 *                       numberOfProducts:
 *                         type: number
 *                         example: 12
 *       401:
 *         description: Non autorisé - Token manquant ou invalide
 *       403:
 *         description: Accès refusé - Rôle insuffisant
 *       500:
 *         description: Erreur serveur
 */
router.get('/stock-per-category', protect, authorize('admin', 'staff'),
  reportController.totalStockPerCategory);

/**
 * @swagger
 * /api/reports/stock-movements:
 *   get:
 *     summary: Obtenir les mouvements de stock par date
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     description: Récupère l'historique des mouvements de stock avec filtres par date (Accès Admin/Staff uniquement)
 *     parameters:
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
 *         name: type
 *         schema:
 *           type: string
 *           enum: [entry, exit, adjustment]
 *         description: Type de mouvement
 *         example: entry
 *     responses:
 *       200:
 *         description: Mouvements de stock récupérés avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 movements:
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
 *                       type:
 *                         type: string
 *                         enum: [entry, exit, adjustment]
 *                         example: entry
 *                       quantity:
 *                         type: number
 *                         example: 50
 *                       date:
 *                         type: string
 *                         format: date-time
 *                       user:
 *                         type: object
 *                         properties:
 *                           username:
 *                             type: string
 *                             example: admin
 *                       reason:
 *                         type: string
 *                         example: Nouvelle livraison
 *                 total:
 *                   type: number
 *                   example: 25
 *       401:
 *         description: Non autorisé - Token manquant ou invalide
 *       403:
 *         description: Accès refusé - Rôle insuffisant
 *       500:
 *         description: Erreur serveur
 */
router.get('/stock-movements', protect, authorize('admin', 'staff'),
  reportController.stockMovementByDate);

/**
 * @swagger
 * /api/reports/low-stock:
 *   get:
 *     summary: Alertes de stock faible
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     description: Récupère la liste des produits avec un stock faible ou en rupture (Accès Admin/Staff uniquement)
 *     parameters:
 *       - in: query
 *         name: threshold
 *         schema:
 *           type: number
 *         description: Seuil de stock minimum (par défaut 10)
 *         example: 20
 *     responses:
 *       200:
 *         description: Alertes de stock faible récupérées avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 lowStockProducts:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 507f1f77bcf86cd799439011
 *                       name:
 *                         type: string
 *                         example: Souris Logitech MX Master 3
 *                       sku:
 *                         type: string
 *                         example: LOG-MX3-001
 *                       currentStock:
 *                         type: number
 *                         example: 5
 *                       minStock:
 *                         type: number
 *                         example: 20
 *                       category:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: string
 *                             example: Accessoires
 *                       status:
 *                         type: string
 *                         enum: [critical, low, out_of_stock]
 *                         example: critical
 *                 totalAlerts:
 *                   type: number
 *                   example: 8
 *       401:
 *         description: Non autorisé - Token manquant ou invalide
 *       403:
 *         description: Accès refusé - Rôle insuffisant
 *       500:
 *         description: Erreur serveur
 */
router.get('/low-stock', protect, authorize('admin', 'staff'),
  reportController.lowStockAlert);


module.exports = router;