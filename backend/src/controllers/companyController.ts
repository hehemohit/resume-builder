import { Request, Response, NextFunction } from 'express';
import CompanyProfile from '../models/CompanyProfile';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth';

// @desc    Get all company profiles for a user
// @route   GET /api/companies
// @access  Private
export const getCompanies = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const companies = await CompanyProfile.find({
      userId: req.user!._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: companies.length,
      data: companies,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single company profile
// @route   GET /api/companies/:id
// @access  Private
export const getCompany = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const company = await CompanyProfile.findOne({
      _id: req.params.id,
      userId: req.user!._id,
    });

    if (!company) {
      res.status(404).json({
        success: false,
        message: 'Company profile not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create company profile
// @route   POST /api/companies
// @access  Private
export const createCompany = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
      return;
    }

    req.body.userId = req.user!._id;

    const company = await CompanyProfile.create(req.body);

    res.status(201).json({
      success: true,
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update company profile
// @route   PUT /api/companies/:id
// @access  Private
export const updateCompany = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let company = await CompanyProfile.findOne({
      _id: req.params.id,
      userId: req.user!._id,
    });

    if (!company) {
      res.status(404).json({
        success: false,
        message: 'Company profile not found',
      });
      return;
    }

    company = await CompanyProfile.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      data: company,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete company profile
// @route   DELETE /api/companies/:id
// @access  Private
export const deleteCompany = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const company = await CompanyProfile.findOne({
      _id: req.params.id,
      userId: req.user!._id,
    });

    if (!company) {
      res.status(404).json({
        success: false,
        message: 'Company profile not found',
      });
      return;
    }

    await CompanyProfile.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Company profile deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

