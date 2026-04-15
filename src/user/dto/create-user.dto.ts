import { IsString, Length, IsNotEmpty } from "class-validator";
export class CreateUserDTO {
    @IsNotEmpty()
    @IsString()
    @Length(5,14)
    userName: string;
    @IsNotEmpty()
    @IsString()
    @Length(8,undefined)
    password: string;

}