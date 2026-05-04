import { IsString } from 'class-validator';

export class createMessageDto{
    @IsString()
    content: string;

    // constructor(content: string) {
    //     this.content = content;
    // }
};