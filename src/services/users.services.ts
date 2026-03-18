import { db } from "config/db";
import { Users } from "db/schema";
import { logger } from "logger/app.logger";
import { ApiError } from "utils/api-error.utils";
import { getErrorMessage, getErrorStatus } from "utils/common.utils";

export const getUsers = async () => {
  try {
    logger.info("fetching users");

    // const user = null;
    // const a = (user as any).a;

    // throw new ApiError("test error", HTTP_STATUS.BAD_REQUEST);

    const allUsers = await db.select().from(Users);

    logger.info("successfully fetched users");

    return allUsers;
  } catch (error) {
    logger.error(`Error in users.services.getUsers : ${getErrorMessage(error)}`);

    throw new ApiError(getErrorMessage(error), getErrorStatus(error));
  }
};
