import { productsController } from '@/controllers';
import { validateBody } from '@/middlewares';
import { productSchema } from '@/schemas';
import { Router } from 'express';

const productsRouter = Router();

productsRouter
    .get('/', productsController.getProducts)
    .post('/', validateBody(productSchema), productsController.postProducts)

export { productsRouter };