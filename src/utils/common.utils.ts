import { ApiError } from "./api-error.utils";

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError) {
    return error.message ?? "unknown api error";
  }

  if (error instanceof Error) {
    return error.message ?? "unknown error";
  }

  return "something went wrong";
};

export const getErrorStatus = (error: unknown): number => {
  if (error instanceof ApiError) {
    return error.status || 500;
  }

  return 500;
};
