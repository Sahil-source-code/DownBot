import {Router} from "expresss"
import { sendMessageValidator } from "../validators/conversation.validator.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router=Router()


/**
 * @POST 
 * @route /api/v1/conversation
 * @desc handle the user message
 * req.body should contain the user message and conversation ID (conversationId is optional)
 */

router.post("/",requireAuth,sendMessageValidator,validate)


export default router;