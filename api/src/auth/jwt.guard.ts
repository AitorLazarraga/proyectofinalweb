import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}
  async canActivate(context: ExecutionContext){
    const request = context.switchToHttp().getRequest();
    const [tipo, token] = request.headers.authorization?.split(' ') ?? [];
    if(tipo !== 'Bearer' || !token) { throw new UnauthorizedException("Usuario Incorrecto");}
    
    try {
      request.user = await this.jwtService.verifyAsync(token);
    } catch {
      throw new UnauthorizedException('Token inválido o caducado');
    }
    return true;
  }
}
