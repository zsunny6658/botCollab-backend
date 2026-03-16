import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';

@Injectable()
export class MessagesService {
  constructor(@InjectRepository(Message) private messagesRepository: Repository<Message>) {}

  async findAll(): Promise<Message[]> {
    return this.messagesRepository.find({ relations: ['sender', 'bot', 'conversation'] });
  }

  async findOne(id: string): Promise<Message> {
    return this.messagesRepository.findOneBy({ id });
  }

  async create(message: Partial<Message>): Promise<Message> {
    const newMessage = this.messagesRepository.create(message);
    return this.messagesRepository.save(newMessage);
  }

  async update(id: string, updateMessage: Partial<Message>): Promise<Message> {
    await this.messagesRepository.update(id, updateMessage);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.messagesRepository.delete(id);
  }
}
