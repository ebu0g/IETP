import { prisma } from "../config/db.js";

import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

const register = async (req, res) => {
	try {
		const { fullName, email, password, fydaFanNumber } = req.body;

		const userExists = await prisma.user.findUnique({
			where: { email: email },
		});

		if (userExists) {
			return res
				.status(400)
				.json({ error: "User Already exists with this email" });
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		const user = await prisma.user.create({
			data: {
				fullName,
				email,
				fydaFanNumber,
				password: hashedPassword,
			},
		});
		const token = generateToken(user.id, res);
		res.status(201).json({
			status: "success",
			data: {
				user: {
					id: user.id,
					fullName: user.fullName,
					email: user.email,
					fydaFanNumber: user.fydaFanNumber,
				},
				token,
			},
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Server error" });
	}
};

const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		const user = await prisma.user.findUnique({
			where: { email: email },
		});

		if (!user) {
			return res.status(401).json({ error: "Invalid email or Password" });
		}

		const isPasswordValid = await bcrypt.compare(password, user.password);

		if (!isPasswordValid) {
			return res.status(401).json({ error: "Invalid email or Password" });
		}
		const token = generateToken(user.id, res);

		res.status(201).json({
			status: "success",
			data: {
				user: {
					id: user.id,
					email: user.email,
				},
                token
			},
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Server error" });
	}
};

const logout = async (req, res) => {
	res.cookie("jwt", "", {
		httpOnly: true,
		expires: new Date(0),
	});

	res.status(200).json({
		status: "success",
		message: "Logged out successfully",
	});
};
export { register, login, logout };
