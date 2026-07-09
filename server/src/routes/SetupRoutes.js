'use strict';

/**
 * SetupRoutes.js
 *
 * All routes are protected — require a valid JWT cookie.
 *
 *  GET  /api/setup  — fetch current setup (or { exists: false })
 *  POST /api/setup  — create initial setup (first login onboarding)
 *  PUT  /api/setup  — update existing setup
 */
const express            = require('express');
const router             = express.Router();
const SetupController    = require('../modules/setup/SetupController');
const { setupSchema }    = require('../modules/setup/SetupValidation');
const { validate }       = require('../middlewares/ValidationMiddleware');
const { authenticate }   = require('../middlewares/AuthMiddleware');

// Every setup endpoint is protected
router.use(authenticate);

router.get('/',  SetupController.getSetup);
router.post('/', validate(setupSchema), SetupController.createSetup);
router.put('/',  validate(setupSchema), SetupController.updateSetup);

module.exports = router;
