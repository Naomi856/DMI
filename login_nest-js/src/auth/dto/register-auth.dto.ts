import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class RegisterAuthDto{
    
    @IsNotEmpty({ message: 'El nombre es obligatorio' })
    @IsString()
    name: string;

    @IsNotEmpty({ message: 'El apellido es obligatorio' })
    @IsString()
    lastname: string;

    @IsNotEmpty( { message: 'El email es obligatorio'})
    @IsString()
    @IsEmail({}, { message: 'El email no es válido' })
    email: string;
    
    @IsNotEmpty({ message: 'El teléfono es obligatorio' })
    @IsString()
    phone: string;
    
    @IsNotEmpty( { message: 'La constraseña es obligatoria'})
    @IsString({ message: 'La constraseña no es valida'})
    @MinLength(6, { message: "La contraseña debe tener mínimo 6 caracteres" })
    password: string;
}