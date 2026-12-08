import {
  SESSION_COOKIE,
  cookieHeader,
  isSecureRequest,
  json,
} from "../_shared";
import type { PagesFunction } from "../_types";

export const onRequestPost: PagesFunction = async ({ request }) => {
  return json(
    { ok: true },
    200,
    {
      "set-cookie": cookieHeader(SESSION_COOKIE, "", {
        maxAge: 0,
        secure: isSecureRequest(request),
      }),
    },
  );
};
