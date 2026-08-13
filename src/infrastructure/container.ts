/**
 * CAPA DE INFRAESTRUCTURA · Contenedor de dependencias
 *
 * Punto único donde se decide qué implementación concreta cumple cada puerto
 * del dominio/aplicación. Las capas superiores importan estas constantes ya
 * tipadas con la INTERFAZ, nunca con la clase concreta.
 */
import type { CartStoragePort } from "@/application/ports/cart-storage.port";
import type { ProductRepository } from "@/domain/repositories/product.repository";
import { InMemoryProductRepository } from "./repositories/in-memory-product.repository";
import { LocalCartStorage } from "./storage/local-cart.storage";

export const productRepository: ProductRepository = new InMemoryProductRepository();

export const cartStorage: CartStoragePort = new LocalCartStorage();
