import { IsString, IsNumber, IsBoolean} from "class-validator";

export class AsignEmployeeRoleDto{
    @IsNumber()
    employeeId!: number;
    
    @IsNumber()
    roleId!: number;
    
    @IsString()
    username!: string;

    @IsString()
    fullname!: string;
}