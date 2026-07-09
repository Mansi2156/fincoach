'use strict';

/**
 * SetupController.js
 *
 * Thin HTTP handlers for the financial setup module.
 * All business logic lives in SetupService.
 *
 *  GET  /api/setup  → getSetup   (returns setup data or { exists: false })
 *  POST /api/setup  → createSetup
 *  PUT  /api/setup  → updateSetup
 */
const SetupService = require('./SetupService');

/**
 * GET /api/setup
 * Returns the user's financial setup.
 * Returns { exists: false } with 200 when no setup has been saved yet
 * so the frontend can distinguish "not found" from a real error.
 */
const getSetup = async (req, res, next) => {
  try {
    const data = await SetupService.getSetup(req.user.id);
    if (!data) {
      return res.status(200).json({ success: true, exists: false, setup: null });
    }
    return res.status(200).json({ success: true, exists: true, setup: data });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/setup
 * Creates the initial financial setup (first-time onboarding).
 */
const createSetup = async (req, res, next) => {
  try {
    const setup = await SetupService.createSetup(req.user.id, req.body);
    return res.status(201).json({
      success: true,
      message: 'Financial setup saved successfully.',
      setup,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/setup
 * Updates an existing financial setup.
 */
const updateSetup = async (req, res, next) => {
  try {
    const setup = await SetupService.updateSetup(req.user.id, req.body);
    return res.status(200).json({
      success: true,
      message: 'Financial setup updated successfully.',
      setup,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSetup, createSetup, updateSetup };
