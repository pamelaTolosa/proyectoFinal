import { JwtService } from '@nestjs/jwt';
import { UsuarioService } from '../src/modules/usuario/usuario.service';
export declare class AuthService {
    private readonly usuarioService;
    private readonly jwtService;
    constructor(usuarioService: UsuarioService, jwtService: JwtService);
    signIn(correo: string, contrasenia: string): Promise<{
        access_token: string;
        usuario: import("../src/modules/usuario/entities/usuario.entity").Usuario;
    }>;
}
