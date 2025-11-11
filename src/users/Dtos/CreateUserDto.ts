import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Le nom d’utilisateur est obligatoire.' })
  username: string;

  @IsEmail({}, { message: 'Adresse email invalide.' })
  email: string;

  @IsNotEmpty({ message: 'Le statut est obligatoire.' })
  status: string;
}