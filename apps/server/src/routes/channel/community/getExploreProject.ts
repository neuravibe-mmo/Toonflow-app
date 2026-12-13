import { Router } from "express";
import { z } from "zod";
import { validateFields } from "@/lib/middleware";
import channelRequest from "@/lib/channelRequest";
import u from "@/utils";

const fields = { projectId: z.string().trim().min(1).max(200) };
const schema = z.strictObject(fields);

export default Router().post("/", validateFields(fields), (req, res) => channelRequest(req, res, async (source, options) => {
  const project = await source.getExploreProject(schema.parse(req.body).projectId, options);
  return { ...project, coverUrl: u.channel.registerExploreCoverUrl(project.coverUrl) };
}));
