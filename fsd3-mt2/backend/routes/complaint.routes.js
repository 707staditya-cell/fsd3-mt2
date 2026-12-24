import { Router } from "express";
import {
  create,
  list,
  details,
  update,
  remove,
} from "../controllers/complaint.controller.js";
const router = Router();
router.route("/").post(create).get(list);
router.route("/:id").get(details).put(update).delete(remove);
export default router;
