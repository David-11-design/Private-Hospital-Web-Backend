import { IsString, IsNumber, IsBoolean} from "class-validator";

export class GenerateUsernameDto{
    @IsNumber()
    employeeId!: number;
    
    @IsNumber()
    roleId!: number;

    @IsString()
    username!: string;

    @IsString()
    fullname!: string;
}