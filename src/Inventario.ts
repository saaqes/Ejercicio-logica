class Producto {
  constructor(
    public id: number,
    public nombre: string,
    public precio: number,
    public stock: number
  ) {}
}
class Inventario {
  private productos: Producto[] = [];
  agregarProducto(producto: Producto): void {
    this.productos.push(producto);
  }
  buscarPorNombre(nombre: string): Producto | undefined {
    return this.productos.find(
      (p) => p.nombre.toLowerCase() === nombre.toLowerCase()
    );
  }
  listarProductos(): void {
    if (this.productos.length === 0) {
      console.log("El inventario está vacío.");
      return;
    }
    console.log("Lista de productos:");
    this.productos.forEach((p) => {
      console.log(
        `ID: ${p.id} | Nombre: ${p.nombre} | Precio: $${p.precio} | Stock: ${p.stock}`
      );
    });
  }
  valorTotal(): number {
    return this.productos.reduce(
      (total, p) => total + p.precio * p.stock,
      0
    );
  }
}
const inventario = new Inventario();
inventario.agregarProducto(new Producto(1, "Manzanas", 2.5, 30));
inventario.agregarProducto(new Producto(2, "Bananas", 1.5, 50));
inventario.agregarProducto(new Producto(3, "Peras", 3.0, 20));
inventario.listarProductos();
const buscado = inventario.buscarPorNombre("bananas");
console.log(" Producto encontrado:", buscado);
console.log(" Valor total del inventario: $", inventario.valorTotal());
