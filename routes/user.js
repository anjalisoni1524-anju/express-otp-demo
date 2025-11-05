const express = require("express");
const router = express.Router();
const userController = require("../controller/user");
const { body } = require("express-validator");

router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("name is required"),

    body("email")
      .notEmpty()
      .withMessage("email is required")
      .bail()
      .isEmail()
      .withMessage("email must be valid"),

    body("phone")
      .notEmpty()
      .withMessage("phone is required!")
      .bail()
      .isNumeric()
      .withMessage("phone must contain only digits")
      .isLength({ min: 10, max: 10 })
      .withMessage("phone number must be exactly 10 digits"),
  ],
  userController.register
);

router.post(
  "/verify",
  [
    body("phone")
      .notEmpty()
      .withMessage("phone is required!")
      .bail()
      .isNumeric()
      .withMessage("phone must contain only digits")
      .isLength({ min: 10, max: 10 })
      .withMessage("phone number must be exactly 10 digits"),
    body("otp").notEmpty().withMessage("otp is required!"),
  ],
  userController.verify
);

module.exports = router;
