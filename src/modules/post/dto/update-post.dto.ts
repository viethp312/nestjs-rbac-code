import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';

import { PostStatus } from '../post.entity';

export class UpdatePostDto {
  @ApiProperty({
    description: 'The title of the post',
    example: 'My first post',
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({
    description: 'The content of the post',
    example: 'This is the content of my first post',
  })
  @IsString()
  @IsOptional()
  content?: string;

  @ApiProperty({
    description: 'The status of the post',
    enum: PostStatus,
    example: PostStatus.Published,
  })
  @IsEnum(PostStatus)
  @IsOptional()
  status?: PostStatus;
}
