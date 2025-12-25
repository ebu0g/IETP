export const getMe = async (req, res) => {
    // req.user is already populated by authMiddleware
    res.status(200).json({ status: "success", data: req.user });
};


import bcrypt from "bcryptjs";
import { prisma } from "../config/db.js";

// @desc    Get user points balance and transaction history
// @route   GET /api/points
export const getPointsAndHistory = async (req, res) => {
    try {
        // 1. Fetch the user's transaction history from the database
        const history = await prisma.transaction.findMany({
            where: { userId: req.user.id },
            include: {
                reward: {
                    select: { title: true } // If it was a reward, show the name
                }
            },
            orderBy: {
                createdAt: 'desc' // Newest transactions first
            }
        });

        // 2. Return the current points (from req.user) and the history
        res.status(200).json({
            status: "success",
            data: {
                currentPoints: req.user.points,
                history: history
            }
        });
    } catch (error) {
        console.error("Points Fetch Error:", error);
        res.status(500).json({ error: "Could not retrieve points history" });
    }
};

// @desc    Change user password
// @route   PUT /api/users/change-password
// @access  Private
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Find the user
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check current password
    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update user
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    res.status(200).json({ status: "success", message: "Password updated successfully" });
  } catch (error) {
    console.error("Password Change Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/me
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const { fullName, email, fydaFanNumber } = req.body;

    // Optional: check if email or fan number already exists
    if (email) {
      const existingEmail = await prisma.user.findUnique({ where: { email } });
      if (existingEmail && existingEmail.id !== req.user.id) {
        return res.status(400).json({ message: "Email already in use" });
      }
    }

    if (fydaFanNumber) {
      const existingFanNumber = await prisma.user.findUnique({ where: { fydaFanNumber } });
      if (existingFanNumber && existingFanNumber.id !== req.user.id) {
        return res.status(400).json({ message: "FydaFanNumber already in use" });
      }
    }

    // Update user
    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        fullName,
        email,
        fydaFanNumber
      },
    });

    res.status(200).json({ status: "success", data: updatedUser });
  } catch (error) {
    console.error("Profile Update Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
