import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Kevin Garcia' })
  @IsString()
  @MinLength(3)
  nombre: string;

  @ApiProperty({ example: 'kevin@mail.com' })
  @IsEmail()
  correo: string;

  @ApiProperty({ example: '12345678', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'San Salvador', required: false })
  @IsOptional()
  @IsString()
  direccion?: string;
}