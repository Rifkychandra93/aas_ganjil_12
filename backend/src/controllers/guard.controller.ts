import { Response } from "express";
import { AuthRequest } from "@/middlewares/auth.middleware";
import { guardDashboardService } from "@/services/guard.service";

export const getGuardDashboard = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  const result = await guardDashboardService(req.user!.id);
  res.status(result.statusCode).json(result);
};
