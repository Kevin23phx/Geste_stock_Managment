const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');



/**
 * @swagger
 * /:
 *   post:
 *     summary: Créer un nouveau produit
 *     description: Ajoute un nouveau produit dans la base de données
 *     tags:
 *       - Produits
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *                 example: "iPhone 15 Pro"
 *               price:
 *                 type: number
 *                 example: 1199.99
 *               description:
 *                 type: string
 *                 example: "Smartphone haut de gamme"
 *     responses:
 *       201:
 *         description: Produit créé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Données invalides
 */
router.post('/', productController.createProduct);


/**
 * @swagger
 * /:
 *   get:
 *     summary: Récupérer tous les produits
 *     description: Retourne la liste de tous les produits avec pagination et filtres
 *     tags:
 *       - Produits
 *     parameters:
 *       - name: page
 *         in: query
 *         description: Numéro de la page
 *         schema:
 *           type: integer
 *           default: 1
 *       - name: limit
 *         in: query
 *         description: Nombre d'éléments par page
 *         schema:
 *           type: integer
 *           default: 20
 *       - name: category
 *         in: query
 *         description: Filtrer par catégorie
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des produits
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     page:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 */
router.get('/', productController.getAllProducts);

/**
 * @swagger
 * /{id}:
 *   get:
 *     summary: Récupérer un produit par son ID
 *     description: Retourne les détails d'un produit spécifique
 *     tags:
 *       - Produits
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID du produit
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Détails du produit
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Produit non trouvé
 */
router.get('/:id', productController.getProductById);

/**
 * @swagger
 * /{id}:
 *   put:
 *     summary: Mettre à jour un produit
 *     description: Met à jour les informations d'un produit existant
 *     tags:
 *       - Produits
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID du produit à mettre à jour
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductUpdate'
 *     responses:
 *       200:
 *         description: Produit mis à jour
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Produit non trouvé
 */
router.put('/:id', productController.updateProduct);

/**
 * @swagger
 * /{id}:
 *   delete:
 *     summary: Supprimer un produit
 *     description: Supprime définitivement un produit (action irréversible)
 *     tags:
 *       - Produits
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID du produit à supprimer
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Produit supprimé
 *       404:
 *         description: Produit non trouvé
 *       409:
 *         description: Conflit avec des dépendances
 */
router.delete('/:id', productController.deleteProduct);

/**
 * @swagger
 * 
 * /products:
 *   post:
 *     summary: Créer un nouveau produit
 *     description: |
 *       Crée un nouveau produit dans le catalogue.
 *       
 *       ### Permissions requises :
 *       - Rôle : `admin` ou `manager`
 *       - Permission : `products:create`
 *       
 *       ### Validation :
 *       - Tous les champs requis doivent être fournis
 *       - Le SKU doit être unique dans tout le catalogue
 *       - Les prix doivent être valides et supérieurs à 0
 *       
 *       ### Notes :
 *       - Les images doivent être uploadées séparément via l'endpoint `/upload`
 *       - Le slug est auto-généré à partir du nom si non fourni
 *     tags: [Products - Admin]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductCreate'
 *     responses:
 *       201:
 *         description: Produit créé avec succès
 *         headers:
 *           Location:
 *             schema:
 *               type: string
 *             description: URL du produit créé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductResponse'
 *       400:
 *         description: Données invalides
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       403:
 *         $ref: '#/components/responses/ForbiddenError'
 *       409:
 *         description: Conflit (SKU déjà existant)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       429:
 *         $ref: '#/components/responses/RateLimitError'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 *     x-code-samples:
 *       - lang: curl
 *         label: cURL
 *         source: |
 *           curl -X POST "https://api.example.com/products" \
 *             -H "Authorization: Bearer {token}" \
 *             -H "Content-Type: application/json" \
 *             -d '{
 *               "name": "Nouveau produit",
 *               "price": 99.99,
 *               "sku": "PROD-001"
 *             }'
 */
router.post('/', protect, authorize('admin', 'manager'), productController.createProduct);


module.exports = router;