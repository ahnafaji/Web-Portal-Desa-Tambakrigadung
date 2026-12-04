import { Router } from "express";
import * as beritaController from "../controllers/beritaController.js";
import { uploadImagesOnly } from "../middlewares/uploadValidator.js";
import { authenticate, authorize, optionalAuthenticate } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { beritaAdminMutationSchema, beritaAdminUpdateSchema } from "../validations/schemas.js";

const router = Router();

router.get("/", optionalAuthenticate, beritaController.getBeritaList);
router.get("/halaman", beritaController.getBeritaPage);
router.get("/:slug", optionalAuthenticate, beritaController.getBeritaDetail);

// Protected Admin Mutation Routes (supporting multipart image upload)
router.post(
  "/",
  authenticate,
  authorize("SUPER_ADMIN", "OPERATOR_DESA"),
  uploadImagesOnly.single("gambar"),
  validate(beritaAdminMutationSchema),
  beritaController.createBerita
);
router.put(
  "/:id",
  authenticate,
  authorize("SUPER_ADMIN", "OPERATOR_DESA"),
  uploadImagesOnly.single("gambar"),
  validate(beritaAdminUpdateSchema),
  beritaController.updateBerita
);
router.delete("/:id", authenticate, authorize("SUPER_ADMIN"), beritaController.deleteBerita);

export default router;
