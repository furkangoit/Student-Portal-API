import { Router } from 'express';
import { ctrlWrapper } from '../utils/ctrlWrapper.js';
import { 
  getGoogleOAuthUrlController, 
  loginWithGoogleController,
  logoutController,
  refreshController
} from '../controllers/auth.js';

const router = Router();

// Route tanımlamaları
router.get('/get-oauth-url', ctrlWrapper(getGoogleOAuthUrlController));
router.post('/confirm-oauth', ctrlWrapper(loginWithGoogleController));

router.post('/logout', ctrlWrapper(logoutController));
router.post('/refresh', ctrlWrapper(refreshController));

// ⚠️ Hatanın sebebi bu satırın eksik olmasıydı:
export default router;