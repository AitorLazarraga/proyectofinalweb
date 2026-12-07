import { AuthService } from './auth.service.js';
import { LoginUserDto } from './dto/login.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginUserDto): Promise<{
        access_token: string;
        user: string;
    }>;
    profile(req: any): any;
}
