import { AuthService } from './auth.service';
import { UsuarioService } from '../src/modules/usuario/usuario.service';
export declare class AuthController {
    private readonly authService;
    private readonly usuarioService;
    constructor(authService: AuthService, usuarioService: UsuarioService);
    signIn(signInDto: Record<string, any>): Promise<{
        access_token: string;
        usuario: import("../src/modules/usuario/entities/usuario.entity").Usuario;
    }>;
    getProfile(req: any): Promise<import("../src/modules/usuario/entities/usuario.entity").Usuario>;
}
