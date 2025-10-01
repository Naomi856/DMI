import { IsNegative, IsNotEmpty, IsString } from "class-validator";

export class UpdateUserDto
{
    @IsNotEmpty()
    @IsString()
    name?:String;
    @IsNotEmpty()
    @IsString()
    lastname?:String;
    @IsString({message: 'Debe de tener 10 digitos'})
    phone?:String;
}