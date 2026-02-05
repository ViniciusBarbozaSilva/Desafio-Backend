import { IsString, IsNotEmpty } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  startDateTime: string;

  @IsString()
  @IsNotEmpty()
  endDateTime: string;

  @IsString()
  @IsNotEmpty()
  userId: string;
}
