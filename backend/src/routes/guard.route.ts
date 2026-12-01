import { Router } from "express";
import { getGuardDashboard } from "@/controllers/guard.controller";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { roleMiddleware } from "@/middlewares/role.middleware";

const router = Router();

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("GUARD", "ADMIN", "SUPERADMIN"),
  getGuardDashboard
);

export default router;
