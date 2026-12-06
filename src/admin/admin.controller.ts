import { Body ,Controller, Get, Post } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateEmployeeDto, AsignEmployeeRoleDto } from './DTOs/index.dto';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) { }

  @Post('create-employee')
  async createEmployee(@Body() dto: CreateEmployeeDto) {
    return await this.adminService.createEmployee(dto);
  }

  @Get('get-employees')
  async getEmployees() {
    return await this.adminService.getEmployees();
  }

  @Post('asign-employee-role')
  async asignEmployeeRole(@Body() dto: AsignEmployeeRoleDto) {
    return await this.adminService.asignEmployeeRole(dto);
  }

  @Get('get-specialities')
  async getSpecialities() {
    return await this.adminService.getSpecialities();
  }
}
