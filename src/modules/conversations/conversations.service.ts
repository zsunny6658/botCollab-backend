import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Conversation } from './conversation.entity';

@Injectable()
export class ConversationsService {
  constructor(
    @InjectRepository(Conversation)
    private conversationsRepository: Repository<Conversation>,
  ) {}

  async findAll(): Promise<Conversation[]> {
    return this.conversationsRepository.find({ relations: ['owner'] });
  }

  async findOne(id: string): Promise<Conversation> {
    return this.conversationsRepository.findOneBy({ id });
  }

  async create(conversation: Partial<Conversation>): Promise<Conversation> {
    const newConversation = this.conversationsRepository.create(conversation);
    return this.conversationsRepository.save(newConversation);
  }

  async update(id: string, updateConversation: Partial<Conversation>): Promise<Conversation> {
    await this.conversationsRepository.update(id, updateConversation);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.conversationsRepository.delete(id);
  }
}
