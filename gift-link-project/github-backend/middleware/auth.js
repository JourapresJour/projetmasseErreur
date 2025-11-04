const jwt = require('jsonwebtoken');

function auth(req, res, next) {
    // Récupérer le token de l'en-tête (standard: "Bearer TOKEN")
    const token = req.header('Authorization');

    // Vérifier l'existence du token
    if (!token) {
        // 401 Unauthorized
        return res.status(401).json({ error: 'Access denied. No token provided.' });  
    }

    try {
        // Retirer le préfixe "Bearer " pour obtenir le token pur
        const tokenValue = token.startsWith('Bearer ') ? token.substring(7) : token;  

        // Vérifier et décoder le token
        const decoded = jwt.verify(tokenValue, process.env.JWT_SECRET);

        // Ajouter l'utilisateur décodé à l'objet de requête
        req.user = decoded;

        // Passer au middleware/handler suivant
        next();

    } catch (ex) {
        // 400 Bad Request (Token invalide)
        res.status(400).json({ error: 'Invalid token.' });
    }
}

module.exports = auth;
