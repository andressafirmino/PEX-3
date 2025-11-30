import { Products } from "@/protocols";
import { productsRepository } from "@/repositories";

async function getProducts() {
    const products = await productsRepository.getProducts();
    return products;
}

async function postProduct(newProduct: Products) {
    const product = await productsRepository.postProduct(newProduct);
    return product;
}
export const productsService = {
    getProducts,
    postProduct
}