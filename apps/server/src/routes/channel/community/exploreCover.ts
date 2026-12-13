import { Router } from "express";
import { z } from "zod";
import u from "@/utils";
import { sendFile } from "@/utils/fileHttp";
import { validateFields } from "@/lib/middleware";

const fields = {
  id: z.string().regex(/^[a-f0-9]{32}$/),
};

export default Router().get("/", validateFields(fields, "query"), async (req, res, next) => {
  const { filePath, contentType } = await u.channel.getExploreCover(req.query.id as string);
  res.set({
    "Content-Type": contentType,
    "Cache-Control": "public, max-age=604800, immutable",
    "X-Content-Type-Options": "nosniff",
  });
  await sendFile(res, filePath, { dotfiles: "allow" }, (err) => {
    if (err) next(err);
  });
});
