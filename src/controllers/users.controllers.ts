import { HTTP_STATUS } from "constants/http-status.contants";
import { Request, Response } from "express";
import { apiSuccessResponse } from "utils/api-response";
import * as userService from "../services/users.services";

export const getUsers = async (req: Request, res: Response) => {
  const data = await userService.getUsers();

  return apiSuccessResponse(req, res, {
    data,
    message: "fetched users successfully",
    statusCode: HTTP_STATUS.OK
  });
};
