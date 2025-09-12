import express from 'express';
import liensRoute from './liens.js';
import profsRoute from './profs.js';
import logicielsRoute from './logiciels.js';
import * as lienController from '../controllers/lienController.js';
import * as logicielController from '../controllers/logicielController.js';
import * as profController from '../controllers/profController.js';


const router = express.Router();



router.use('/logiciels', logicielsRoute);
router.use('/profs', profsRoute);
router.use('/liens', liensRoute);


router.get("/liens", lienController.list);
router.get("/liens/:id", lienController.read);
router.post("/liens", lienController.create);
router.put("/liens/:id", lienController.update);
router.delete("/liens/:id", lienController.remove);

router.get("/logiciels", logicielController.list);
router.get("/logiciels/:id", logicielController.read);
router.post("/logiciels", logicielController.create);
router.put("/logiciels/:id", logicielController.update);
router.delete("/logiciels/:id", logicielController.remove);

router.get("/profs", profController.list);
router.get("/profs/:id", profController.read);
router.post("/profs", profController.create);
router.put("/profs/:id", profController.update);
router.delete("/profs/:id", profController.remove);


export default router;