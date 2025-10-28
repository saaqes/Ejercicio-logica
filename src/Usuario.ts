interface Usuario {
    id: number;
    nombre: string;
    email: string;
    activo: boolean;
}
class UsuarioService {
    private usuarios: Usuario[] = [];
    
    crear(Usuario: Usuario): void {
        this.usuarios.push(Usuario);
    }
    descativar(id: number): void {
        const usuario = this.usuarios.find((u) => u.id === id);
        if ( usuario ) {
            usuario.activo = false;
            console.log("usuario ${Usaurio.nombre} desactivado." );
        } else {
            console.log("Usarion con ID ${id} no encontrado");
        }
    }
    listarActivos(): Usuario[] {
        return this.usuarios.filter((u) => u.activo);
    }
}
const servicio = new UsuarioService();
servicio.crear({ id: 1, nombre: "Miguel", email: "miguelangelortiz@gmail.com", activo: true });
servicio.crear({ id: 2, nombre: "Sebas", email: "saqqes@gmail.com", activo: true });
servicio.crear({ id: 3, nombre: "Saral", email: "Saralopez@gmail.com", activo: true });
servicio.descativar(3);
console.log("Los usasrios ativos son:");
console.log(servicio.listarActivos());