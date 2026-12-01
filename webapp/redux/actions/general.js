export const RAISE_ERROR = "RAISE_ERROR";
export const RECOVER_FROM_ERROR = "RECOVER_FROM_ERROR";
export const WAIT_DATA = "WAIT_DATA";
export const OPEN_DIALOG = "OPEN_DIALOG";
export const CLOSE_DIALOG = "CLOSE_DIALOG";

export const openDialog = payload => ({ type: OPEN_DIALOG, payload });

export const closeDialog = { type: CLOSE_DIALOG };

export const waitData = (message, offAction) => ({
  type: WAIT_DATA,
  data: { message, offAction }
});

export const raiseError = error => {
  const pythonMessage = [error?.ename, error?.evalue]
    .filter(value => typeof value === "string" && value.trim())
    .join(": ");
  const message = [pythonMessage, typeof error === "string" ? error : error?.message]
    .find(value => typeof value === "string" && value.trim());

  return {
    error: message || "An unexpected error occurred.",
    type: RAISE_ERROR
  };
};
